import {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";

const FinanceContext = createContext(null);

export const CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Entertainment",
  "Beauty",
  "Health",
  "Others",
];

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

function loadData(key, defaultValue) {
  const saved = localStorage.getItem(key);

  if (saved) {
    return JSON.parse(saved);
  }

  return defaultValue;
}

export function FinanceProvider({ children }) {
  // -------------------------
  // BASIC DATA
  // -------------------------

  const [salary, setSalary] = useState(() =>
    loadData("salary", 0)
  );

const [budgetMonth, setBudgetMonth] = useState(() =>
  loadData(
    "budgetMonth",
    new Date().toLocaleString("default", {
      month: "long",
      year: "numeric",
    })
  )
);

  const [bills, setBills] = useState(() =>
    loadData("bills", [])
  );

  const [expenses, setExpenses] = useState(() =>
    loadData("expenses", [])
  );

  const [goals, setGoals] = useState(() =>
    loadData("goals", {
      personalSavings: {
        name: "Personal Savings",
        target: 0,
        saved: 0,
        deadline: "",
      },

      goaTrip: {
        name: "Goa Trip",
        target: 0,
        saved: 0,
        deadline: "",
      },

      emergencyFund: {
        name: "Emergency Fund",
        target: 0,
        saved: 0,
        deadline: "",
      },
    })
  );

  const [goalTransactions, setGoalTransactions] = useState(() =>
    loadData("goalTransactions", [])
  );
  const [budgetHistory, setBudgetHistory] = useState(() =>
  loadData("budgetHistory", [])
);
  const [activities, setActivities] = useState(() =>
  loadData("activities", [])
);

  // -------------------------
  // SAVE TO LOCAL STORAGE
  // -------------------------

  useEffect(() => {
    localStorage.setItem("salary", JSON.stringify(salary));
  }, [salary]);

  useEffect(() => {
    localStorage.setItem("bills", JSON.stringify(bills));
  }, [bills]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
  localStorage.setItem(
    "activities",
    JSON.stringify(activities)
  );
}, [activities]);

  useEffect(() => {
    localStorage.setItem(
      "goalTransactions",
      JSON.stringify(goalTransactions)
    );
  }, [goalTransactions]);

useEffect(() => {
  localStorage.setItem(
    "budgetHistory",
    JSON.stringify(budgetHistory)
  );
}, [budgetHistory]);

useEffect(() => {
  localStorage.setItem(
    "budgetMonth",
    JSON.stringify(budgetMonth)
  );
}, [budgetMonth]);

  // -------------------------
  // BILL FUNCTIONS
  // -------------------------

 const addBill = (bill) => {
  const newBill = {
    id: makeId("bill"),
    ...bill,
  };

  setBills((prev) => [...prev, newBill]);

setActivities((prev) => [
  {
    id: makeId("activity"),
    type: "Bill",
    title: bill.name,
    amount: Number(bill.amount),
    date: new Date().toLocaleString(),
  },
  ...prev,
]);

setGoalTransactions((prev) => [
    {
      id: makeId("activity"),
      type: "Bill",
      title: bill.name,
      amount: Number(bill.amount),
      date: new Date().toLocaleDateString(),
    },
    ...prev,
  ]);
};

  const updateBill = (id, updates) => {
    setBills((prev) =>
      prev.map((bill) =>
        bill.id === id ? { ...bill, ...updates } : bill
      )
    );
  };

  const deleteBill = (id) => {
    setBills((prev) =>
      prev.filter((bill) => bill.id !== id)
    );
  };

  // -------------------------
// EXPENSE FUNCTIONS
// -------------------------

const addExpense = (expense) => {
  const newExpense = {
    id: makeId("expense"),
    ...expense,
  };

 setExpenses((prev) => [newExpense, ...prev]);

setActivities((prev) => [
  {
    id: makeId("activity"),
    type: "Expense",
    title: expense.name,
    amount: Number(expense.amount),
    date: new Date().toLocaleString(),
  },
  ...prev,
]);

  setGoalTransactions((prev) => [
    {
      id: makeId("activity"),
      type: "Expense",
      title: expense.name,
      amount: Number(expense.amount),
      date: new Date().toLocaleDateString(),
    },
    ...prev,
  ]);
};

  const deleteExpense = (id) => {
    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    );
  };

  // -------------------------
  // GOAL FUNCTIONS
  // -------------------------

  const contributeToGoal = (goalKey, amount) => {
    amount = Number(amount);

    if (amount <= 0) return;

    setGoals((prev) => ({
      ...prev,
      [goalKey]: {
        ...prev[goalKey],
        saved: prev[goalKey].saved + amount,
      },
    }));

    setGoalTransactions((prev) => [
      {
        id: makeId("txn"),
        goal: goalKey,
        type: "Contribution",
        amount,
        date: new Date().toLocaleDateString(),
      },
      ...prev,
    ]);
  };

// -------------------------
// GOAL WITHDRAWAL
// -------------------------

const withdrawFromGoal = (goalKey, amount) => {
  amount = Number(amount);

  if (amount <= 0) return;

  const current = goals[goalKey].saved;

  if (amount > current) {
    alert("You cannot withdraw more than your saved amount.");
    return;
  }

  setGoals((prev) => ({
    ...prev,
    [goalKey]: {
      ...prev[goalKey],
      saved: prev[goalKey].saved - amount,
    },
  }));

  setGoalTransactions((prev) => [
    {
      id: makeId("txn"),
      goal: goalKey,
      type: "Withdrawal",
      amount,
      date: new Date().toLocaleDateString(),
    },
    ...prev,
  ]);
};

// -------------------------
// UPDATE GOAL
// -------------------------

const updateGoal = (goalKey, updates) => {
  setGoals((prev) => ({
    ...prev,
    [goalKey]: {
      ...prev[goalKey],
      ...updates,
    },
  }));
};

// -------------------------
// ADD GOAL
// -------------------------

const addGoal = (goal) => {
  const key = makeId("goal");

  setGoals((prev) => ({
    ...prev,
    [key]: {
      name: goal.name,
      target: Number(goal.target),
      saved: 0,
      deadline: goal.deadline,
    },
  }));
};
// -------------------------
// DELETE GOAL
// -------------------------

const deleteGoal = (goalKey) => {
  setGoals((prev) => {
    const updatedGoals = { ...prev };
    delete updatedGoals[goalKey];
    return updatedGoals;
  });

  setGoalTransactions((prev) =>
    prev.filter((txn) => txn.goal !== goalKey)
  );
};
// -------------------------
// CLOSE MONTH
// -------------------------

const closeMonth = () => {
  const confirmClose = window.confirm(
    `Close ${budgetMonth} budget?`
  );

  if (!confirmClose) return;

  const snapshot = {
    id: makeId("budget"),
    month: budgetMonth,
    salary,
    bills,
    expenses,
    goalTransactions,
    remaining,
    closedOn: new Date().toLocaleString(),
  };

  setBudgetHistory((prev) => [
    snapshot,
    ...prev,
  ]);

  // Reset monthly data
  setSalary(0);
  setBills([]);
  setExpenses([]);
  setActivities([]);

 // Move to the next budget month
const current = new Date(`${budgetMonth} 1`);
current.setMonth(current.getMonth() + 1);

setBudgetMonth(
  current.toLocaleString("default", {
    month: "long",
    year: "numeric",
  })
);
};

// -------------------------
// RESET ALL DATA
// -------------------------

const resetAllData = () => {
  const confirmReset = window.confirm(
    "This will permanently delete all your finance data. Continue?"
  );

  if (!confirmReset) return;

  setSalary(0);
  setBills([]);
  setExpenses([]);

  setGoals({
    personalSavings: {
      name: "Personal Savings",
      target: 0,
      saved: 0,
      deadline: "",
    },

    goaTrip: {
      name: "Goa Trip",
      target: 0,
      saved: 0,
      deadline: "",
    },

    emergencyFund: {
      name: "Emergency Fund",
      target: 0,
      saved: 0,
      deadline: "",
    },
  });

  setGoalTransactions([]);
setActivities([]);
setBudgetHistory([]);

setBudgetMonth(
  new Date().toLocaleString("default", {
    month: "long",
    year: "numeric",
  })
);
};
// -------------------------
// EXPORT CSV
// -------------------------

const exportCSV = () => {
  const rows = [];

  rows.push({
    Type: "Salary",
    Name: "Monthly Salary",
    Amount: salary,
  });

  bills.forEach((bill) => {
    rows.push({
      Type: "Bill",
      Name: bill.name,
      Amount: bill.amount,
    });
  });

  expenses.forEach((expense) => {
    rows.push({
      Type: "Expense",
      Name: expense.name,
      Amount: expense.amount,
    });
  });

  Object.values(goals).forEach((goal) => {
    rows.push({
      Type: "Goal",
      Name: goal.name,
      Saved: goal.saved,
      Target: goal.target,
    });
  });

  const headers = Object.keys(rows[0]);

  const csv = [
    headers.join(","),
    ...rows.map((row) =>
      headers.map((h) => row[h] ?? "").join(",")
    ),
  ].join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "FinanceTrackerData.csv";

  link.click();

  URL.revokeObjectURL(url);
};
  // -------------------------
  // TOTALS
  // -------------------------

  const totalBills = useMemo(() => {
    return bills.reduce(
      (sum, bill) => sum + Number(bill.amount || 0),
      0
    );
  }, [bills]);

  const totalExpensesThisMonth = useMemo(() => {
    return expenses.reduce(
      (sum, expense) => sum + Number(expense.amount || 0),
      0
    );
  }, [expenses]);

  const totalGoalSavings = useMemo(() => {
    return Object.values(goals).reduce(
      (sum, goal) => sum + Number(goal.saved || 0),
      0
    );
  }, [goals]);

  const remaining =
    Number(salary) -
    totalBills -
    totalExpensesThisMonth -
    totalGoalSavings;

  // -------------------------
  // CONTEXT
  // -------------------------

  const value = {

    budgetMonth,
    setBudgetMonth,
   
     budgetHistory,
    closeMonth,

    salary,
    setSalary,

    bills,
    addBill,
    updateBill,
    deleteBill,

    expenses,
    addExpense,
    deleteExpense,

    goals,
    addGoal,
    deleteGoal,
    contributeToGoal,
    withdrawFromGoal,
    updateGoal,

goalTransactions,
activities,

resetAllData,
exportCSV,

    totalBills,
    totalExpensesThisMonth,
    totalGoalSavings,

    remaining,

    CATEGORIES,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);

  if (!ctx) {
    throw new Error(
      "useFinance must be used within a FinanceProvider"
    );
  }

  return ctx;
}