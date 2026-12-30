import { db, auth } from "./firebase-config.js";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

const DEFAULT_STATE = Object.freeze({
	meta: {
		month: null,
		baseBudget: 0,
		portfolioGoal: 200000,
		debtPreviousBalances: {},
		investments: {
			principal: 0,
			annualRatePercent: 3.49,
			monthlyContribution: null,
		},
		gif: {
			principal: 0,
			distributionYieldPercent: 2.5,
			monthlyContribution: 500,
		},
	},
	categories: [],
	transactions: [],
});

function cloneDefaultState() {
	return {
		meta: {
			...DEFAULT_STATE.meta,
			debtPreviousBalances: {},
			investments: { ...DEFAULT_STATE.meta.investments },
			gif: { ...DEFAULT_STATE.meta.gif },
		},
		categories: [],
		transactions: [],
	};
}

function makeId(prefix) {
	return `${prefix}${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function getUserDataPath() {
	const user = auth.currentUser;
	if (!user) throw new Error("User not authenticated");
	return doc(db, "users", user.uid, "userData", "appState");
}

function emitAppEvent(name, detail) {
	try {
		window.dispatchEvent(new CustomEvent(name, { detail }));
	} catch {
		// noop
	}
}

function normalizeCategory(category = {}, fallbackIndex = 0) {
	const type = category.type === "income" ? "income" : "expense";

	const normalized = {
		id: category.id || makeId(`c${fallbackIndex}_`),
		name: String(category.name || "Unnamed"),
		type,
	};

	if (type !== "income") {
		normalized.limit = Number.isFinite(Number(category.limit))
			? Number(category.limit)
			: 0;
	}

	return normalized;
}

function normalizeTransaction(transaction = {}, fallbackIndex = 0) {
	const legacyEntryAt = transaction.date
		? `${transaction.date}T00:00:00.000Z`
		: new Date(0).toISOString();
	return {
		id: transaction.id || makeId(`t${fallbackIndex}_`),
		date: transaction.date || "",
		entryAt: transaction.entryAt || legacyEntryAt,
		amount: Number.isFinite(Number(transaction.amount))
			? Number(transaction.amount)
			: 0,
		categoryId: transaction.categoryId || "",
		type: transaction.type === "income" ? "income" : "expense",
		description: String(transaction.description || ""),
		bankPool: transaction.type !== "income" && transaction.bankPool === true,
	};
}

function normalizeDebtBalances(balances = {}) {
	if (!balances || typeof balances !== "object" || Array.isArray(balances)) {
		return {};
	}

	return Object.fromEntries(
		Object.entries(balances)
			.filter(
				([person, amount]) => person.trim() && Number.isFinite(Number(amount)),
			)
			.map(([person, amount]) => [person.trim(), Number(amount)]),
	);
}

function normalizeInvestments(investments = {}) {
	const monthlyContribution = investments.monthlyContribution;
	return {
		principal: Number.isFinite(Number(investments.principal))
			? Math.max(0, Number(investments.principal))
			: 0,
		annualRatePercent: Number.isFinite(Number(investments.annualRatePercent))
			? Math.max(0, Number(investments.annualRatePercent))
			: 3.49,
		monthlyContribution:
			monthlyContribution == null
				? null
				: Number.isFinite(Number(monthlyContribution))
					? Math.max(0, Number(monthlyContribution))
					: null,
	};
}

function normalizeGif(gif = {}) {
	const principal = gif.principal ?? gif.currentValue;
	const legacyYield = Number(gif.annualDistributionRatePercent);
	const distributionYieldPercent =
		gif.distributionYieldPercent ?? (legacyYield > 0 ? legacyYield : 2.5);
	return {
		principal: Number.isFinite(Number(principal))
			? Math.max(0, Number(principal))
			: 0,
		distributionYieldPercent: Number.isFinite(Number(distributionYieldPercent))
			? Math.min(100, Math.max(0, Number(distributionYieldPercent)))
			: 2.5,
		monthlyContribution: Number.isFinite(Number(gif.monthlyContribution))
			? Math.min(5000, Math.max(0, Number(gif.monthlyContribution)))
			: 500,
	};
}

function sanitizeState(state = {}) {
	const safeState = cloneDefaultState();

	safeState.meta = {
		month: state.meta?.month || null,
		baseBudget: Number.isFinite(Number(state.meta?.baseBudget))
			? Number(state.meta.baseBudget)
			: 0,
		portfolioGoal:
			Number.isFinite(Number(state.meta?.portfolioGoal)) &&
			Number(state.meta.portfolioGoal) > 0
				? Number(state.meta.portfolioGoal)
				: 200000,
		debtPreviousBalances: normalizeDebtBalances(
			state.meta?.debtPreviousBalances,
		),
		investments: normalizeInvestments(state.meta?.investments),
		gif: normalizeGif(state.meta?.gif),
	};

	safeState.categories = Array.isArray(state.categories)
		? state.categories.map(normalizeCategory)
		: [];

	safeState.transactions = Array.isArray(state.transactions)
		? state.transactions.map(normalizeTransaction)
		: [];

	return safeState;
}

async function readStateDoc() {
	const docRef = getUserDataPath();
	const docSnap = await getDoc(docRef);

	if (!docSnap.exists()) {
		return null;
	}

	const data = docSnap.data();
	const { updatedAt, ...state } = data;
	return sanitizeState(state);
}

async function writeStateDoc(state) {
	const cleanedState = sanitizeState(state);
	const docRef = getUserDataPath();

	await setDoc(docRef, {
		...cleanedState,
		updatedAt: serverTimestamp(),
	});

	return cleanedState;
}

export async function initCloudStorage() {
	try {
		const existing = await readStateDoc();
		if (existing) {
			console.log("[Cloud Storage] User data loaded");
			return existing;
		}

		console.log("[Cloud Storage] Creating new user data");
		const initialState = cloneDefaultState();
		await writeStateDoc(initialState);
		return initialState;
	} catch (error) {
		console.error("[Cloud Storage] Init error:", error);
		throw error;
	}
}

export async function getState() {
	try {
		const state = await readStateDoc();
		return state || cloneDefaultState();
	} catch (error) {
		console.error("[Cloud Storage] Get state error:", error);
		return cloneDefaultState();
	}
}

export async function saveStateOrThrow(state) {
	let cleanedState;
	try {
		emitAppEvent("appSaving");
		cleanedState = await writeStateDoc(state);
	} catch (error) {
		console.error("[Cloud Storage] Save state error:", error);
		emitAppEvent("appSaveFailed", { error });
		throw error;
	}

	emitAppEvent("appStateChanged", cleanedState);
	emitAppEvent("appSaved");
	return cleanedState;
}

export async function saveState(state) {
	try {
		await saveStateOrThrow(state);
		return true;
	} catch (error) {
		return false;
	}
}

export async function resetForNewMonth({ month, baseBudget, categories } = {}) {
	const current = await getState();

	const nextState = {
		meta: {
			...current.meta,
			month: month || null,
			baseBudget: Number(baseBudget || 0),
		},
		categories:
			typeof categories === "undefined"
				? current.categories
				: Array.isArray(categories)
					? categories.map((category, index) =>
							normalizeCategory(
								{ ...category, id: makeId(`c${index}_`) },
								index,
							),
						)
					: current.categories,
		transactions: [],
	};

	await saveState(nextState);
	return sanitizeState(nextState);
}

export async function addCategory({ name, limit = 0, type = "expense" } = {}) {
	const state = await getState();

	const category = normalizeCategory({
		id: makeId("c"),
		name,
		limit,
		type,
	});

	state.categories.push(category);
	await saveState(state);

	return category;
}

export async function updateCategory(id, updates = {}) {
	const state = await getState();
	const existing = state.categories.find((category) => category.id === id);
	if (!existing) return null;

	const merged = {
		...existing,
		...updates,
		id: existing.id,
	};

	const normalized = normalizeCategory(merged);
	const index = state.categories.findIndex((category) => category.id === id);
	state.categories[index] = normalized;

	await saveState(state);
	return normalized;
}

export async function removeCategory(id) {
	const state = await getState();
	state.categories = state.categories.filter((category) => category.id !== id);
	await saveState(state);
	return state;
}

export async function addTransaction(transaction) {
	const state = await getState();

	const nextTransaction = normalizeTransaction({
		id: makeId("t"),
		...transaction,
	});

	state.transactions.push(nextTransaction);
	await saveStateOrThrow(state);

	return nextTransaction;
}

export async function editTransaction(id, patch) {
	const state = await getState();
	const index = state.transactions.findIndex(
		(transaction) => transaction.id === id,
	);
	if (index === -1) return null;

	state.transactions[index] = normalizeTransaction({
		...state.transactions[index],
		...patch,
		id,
		entryAt: state.transactions[index].entryAt,
	});

	await saveStateOrThrow(state);
	return state.transactions[index];
}

export async function deleteTransaction(id) {
	const state = await getState();
	state.transactions = state.transactions.filter(
		(transaction) => transaction.id !== id,
	);
	await saveStateOrThrow(state);
	return state;
}

export async function clearAllData() {
	try {
		await writeStateDoc(cloneDefaultState());
		console.log("[Cloud Storage] All data cleared");
		return true;
	} catch (error) {
		console.error("[Cloud Storage] Clear error:", error);
		return false;
	}
}

export async function exportData() {
	const state = await getState();
	return JSON.stringify(state, null, 2);
}

export async function exportTransactionsCsv() {
	const state = await getState();
	const categoriesById = new Map(
		(state.categories || []).map((category) => [
			category.id,
			String(category.name || "Uncategorized"),
		]),
	);
	const monthNames = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	];
	const escapeCsv = (value) => {
		const text = String(value ?? "");
		return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
	};

	const transactions = (state.transactions || []).slice().sort((a, b) => {
		const entryTimeA = Date.parse(a.entryAt || "") || 0;
		const entryTimeB = Date.parse(b.entryAt || "") || 0;
		if (entryTimeA !== entryTimeB) return entryTimeB - entryTimeA;
		return (
			(b.date || "").localeCompare(a.date || "") ||
			(b.id || "").localeCompare(a.id || "")
		);
	});

	const rows = transactions.map((transaction) => {
		const isoMatch = String(transaction.date || "").match(
			/^\d{4}-(\d{2})-(\d{2})$/,
		);
		let month = "";
		let date = "";
		if (isoMatch) {
			const monthIndex = Number(isoMatch[1]) - 1;
			month = monthNames[monthIndex] || "";
			date = `${isoMatch[2]}/${isoMatch[1]}/${String(transaction.date).slice(0, 4)}`;
		}

		const descriptionWithPerson = String(transaction.description || "");
		const personMatch = descriptionWithPerson.match(/\[([^\]]+)\]|\{([^}]+)\}/);
		const person = (personMatch?.[1] || personMatch?.[2] || "").trim();
		const description = descriptionWithPerson
			.replace(/\[([^\]]+)\]|\{([^}]+)\}/g, "")
			.replace(/\s{2,}/g, " ")
			.trim();
		const amount = Number(transaction.amount || 0);
		const formattedAmount = amount.toLocaleString("en-US", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		});

		return [
			month,
			date,
			transaction.type === "income" ? "Income" : "Expense",
			categoriesById.get(transaction.categoryId) || "Uncategorized",
			description,
			`$${formattedAmount}`,
			person,
		]
			.map(escapeCsv)
			.join(",");
	});

	return [
		[
			"Month",
			"Date",
			"Transaction Type",
			"Category",
			"Description",
			"Amount",
			"Person",
		].join(","),
		...rows,
	].join("\r\n");
}

export async function importData(jsonString) {
	try {
		const parsed = JSON.parse(jsonString);
		const cleaned = sanitizeState(parsed);
		await saveState(cleaned);
		return true;
	} catch (error) {
		console.error("[Cloud Storage] Import error:", error);
		return false;
	}
}
