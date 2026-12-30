import { beforeEach, describe, expect, it, vi } from "vitest";

const firestore = vi.hoisted(() => ({
	auth: { currentUser: { uid: "test-user" } },
	doc: vi.fn((...parts) => ({ parts })),
	getDoc: vi.fn(),
	setDoc: vi.fn(),
	serverTimestamp: vi.fn(() => "server-timestamp"),
}));

vi.mock("../firebase-config.js", () => ({ db: {}, auth: firestore.auth }));
vi.mock("firebase/firestore", () => ({
	doc: firestore.doc,
	getDoc: firestore.getDoc,
	setDoc: firestore.setDoc,
	serverTimestamp: firestore.serverTimestamp,
}));

const {
	addTransaction,
	editTransaction,
	deleteTransaction,
	resetForNewMonth,
	saveState,
	exportTransactionsCsv,
} = await import("../cloud-storage.js");

function existingState() {
	return {
		meta: {
			month: "2026-11",
			baseBudget: 3000,
			debtPreviousBalances: {},
			investments: {
				principal: 0,
				annualRatePercent: 3.49,
			},
		},
		categories: [{ id: "food", name: "Food", type: "expense", limit: 500 }],
		transactions: [
			{
				id: "tx-1",
				date: "2026-11-10",
				amount: 20,
				categoryId: "food",
				type: "expense",
				description: "Lunch",
				bankPool: false,
			},
		],
	};
}

beforeEach(() => {
	vi.clearAllMocks();
	firestore.setDoc.mockResolvedValue(undefined);
	firestore.getDoc.mockImplementation(async () => {
		const state = existingState();
		return { exists: () => true, data: () => structuredClone(state) };
	});
});

describe("transaction Firestore persistence", () => {
	it("exports transactions in Excel-compatible CSV format", async () => {
		const state = existingState();
		state.categories.push(
			{
				id: "salary",
				name: "Salary",
				type: "income",
			},
			{
				id: "debt-dad",
				name: "Debt owed to me: Dad",
				type: "expense",
				limit: 5000,
			},
		);
		state.transactions = [
			{
				id: "tx-csv-1",
				date: "2027-01-12",
				entryAt: "2027-01-12T10:15:00.000Z",
				amount: 10000,
				categoryId: "salary",
				type: "income",
				description: "Salary, January",
			},
			{
				id: "tx-csv-2",
				date: "2027-01-13",
				entryAt: "2027-01-13T09:30:00.000Z",
				amount: 5000,
				categoryId: "debt-dad",
				type: "expense",
				description: "Dad owes 5K [Dad]",
			},
		];
		firestore.getDoc.mockResolvedValue({
			exists: () => true,
			data: () => structuredClone(state),
		});

		const csv = await exportTransactionsCsv();
		const lines = csv.split("\r\n");

		expect(lines[0]).toBe(
			"Month,Date,Transaction Type,Category,Description,Amount,Person",
		);
		expect(lines[1]).toBe(
			'January,13/01/2027,Expense,Debt owed to me: Dad,Dad owes 5K,"$5,000.00",Dad',
		);
		expect(lines[2]).toBe(
			'January,12/01/2027,Income,Salary,"Salary, January","$10,000.00",',
		);
	});

	it("adds a new entry timestamp and preserves it when edited", async () => {
		const added = await addTransaction({
			date: "2026-11-11",
			amount: 42,
			categoryId: "food",
			type: "expense",
			description: "Groceries",
		});

		const writtenAfterAdd = firestore.setDoc.mock.calls[0][1];
		const savedEntry = writtenAfterAdd.transactions.find(
			(transaction) => transaction.id === added.id,
		);
		expect(savedEntry.entryAt).toEqual(expect.any(String));

		firestore.setDoc.mockClear();
		firestore.getDoc.mockResolvedValue({
			exists: () => true,
			data: () => structuredClone(writtenAfterAdd),
		});

		await editTransaction(added.id, {
			amount: 55,
			description: "Edited groceries",
		});
		const writtenAfterEdit = firestore.setDoc.mock.calls[0][1];
		const editedEntry = writtenAfterEdit.transactions.find(
			(transaction) => transaction.id === added.id,
		);
		expect(editedEntry.entryAt).toBe(savedEntry.entryAt);
		expect(editedEntry.amount).toBe(55);
	});

	it("persists portfolio goal, contribution sliders, and GIF settings", async () => {
		const state = existingState();
		state.meta.portfolioGoal = 250000;
		state.meta.investments.monthlyContribution = 3621;
		state.meta.gif = {
			principal: 3397.77,
			distributionYieldPercent: 2.5,
			monthlyContribution: 500,
		};

		await expect(saveState(state)).resolves.toBe(true);

		const writtenState = firestore.setDoc.mock.calls[0][1];
		expect(writtenState.meta.portfolioGoal).toBe(250000);
		expect(writtenState.meta.investments.monthlyContribution).toBe(3621);
		expect(writtenState.meta.gif).toEqual(state.meta.gif);
	});

	it("preserves opening debt balances when resetting the month", async () => {
		const state = existingState();
		state.meta.debtPreviousBalances = { Alex: 125 };
		firestore.getDoc.mockResolvedValue({
			exists: () => true,
			data: () => structuredClone(state),
		});

		await resetForNewMonth({ month: "2026-12", baseBudget: 3200 });

		const writtenState = firestore.setDoc.mock.calls[0][1];
		expect(writtenState.meta.debtPreviousBalances).toEqual({ Alex: 125 });
		expect(writtenState.transactions).toEqual([]);
		expect(writtenState.meta.investments).toEqual({
			...state.meta.investments,
			monthlyContribution: null,
		});
		expect(writtenState.meta.gif).toEqual({
			principal: 0,
			distributionYieldPercent: 2.5,
			monthlyContribution: 500,
		});
	});

	it("writes a new transaction to the app-state document", async () => {
		const result = await addTransaction({
			date: "2026-11-11",
			amount: 42,
			categoryId: "food",
			type: "expense",
			description: "Groceries",
			bankPool: true,
		});

		expect(firestore.setDoc).toHaveBeenCalledOnce();
		const writtenState = firestore.setDoc.mock.calls[0][1];
		expect(writtenState.transactions).toContainEqual(
			expect.objectContaining({
				id: result.id,
				amount: 42,
				bankPool: true,
			}),
		);
	});

	it.each([
		[
			"add",
			() =>
				addTransaction({
					date: "2026-11-11",
					amount: 42,
					categoryId: "food",
					type: "expense",
					description: "Groceries",
				}),
		],
		["edit", () => editTransaction("tx-1", { amount: 42 })],
		["delete", () => deleteTransaction("tx-1")],
	])(
		"propagates Firestore permission errors when a transaction is %s",
		async (_action, perform) => {
			const error = Object.assign(
				new Error("Missing or insufficient permissions."),
				{ code: "permission-denied" },
			);
			firestore.setDoc.mockRejectedValue(error);

			await expect(perform()).rejects.toMatchObject({
				code: "permission-denied",
			});
			expect(firestore.setDoc).toHaveBeenCalledOnce();
		},
	);
});
