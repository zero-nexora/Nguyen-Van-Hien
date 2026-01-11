WalletPage – Issues & Anti-patterns Analysis

This document lists the computational inefficiencies, logical bugs, and anti-patterns found in the provided React + TypeScript code.

1. Logical & Functional Issues
Issue 1: Use of an Undefined Variable

Description
The variable lhsPriority is referenced but never defined.
if (lhsPriority > -99) {...}

Impact
Causes a runtime error.
Component will crash during rendering.

Why this is problematic
Indicates lack of proper variable scoping.
Breaks application execution entirely.

Issue 2: Incorrect Filtering Logic

Description
Balances with amount <= 0 are included in the filtered result.

if (balance.amount <= 0) {
  return true;
}

Impact
Wallet displays zero or negative balances.
Incorrect business logic and misleading UI.

Expected Behavior
Only balances with amount > 0 should be displayed.

Issue 3: Type Mismatch Between Interface and Usage

Description
WalletBalance interface does not define blockchain, but the code accesses it.

balance.blockchain

Impact
TypeScript safety is violated.
Potential runtime errors if data shape changes.

Why this is problematic
Breaks contract between data and type definitions.
Defeats the purpose of using TypeScript.

2. Computational Inefficiencies
Issue 4: Unnecessary Dependency in useMemo

Description
prices is included in the dependency array but not used inside the memoized function.

useMemo(() => { ... }, [balances, prices]);

Impact
Causes unnecessary recalculations.
Reduces effectiveness of memoization.

Issue 5: Multiple Iterations Over the Same Dataset

Description
The balances array is:
filtered
sorted
mapped again later

Impact
Increased time complexity.
Performance degradation for large datasets.

Why this matters
Wallets may contain many assets.
Repeated array operations scale poorly.

3. React & Hooks Anti-patterns
Issue 6: Unstable Helper Function Used Inside useMemo

Description
getPriority is recreated on every render.

const getPriority = (blockchain: any): number => { ... }

Impact
Reduces memoization benefits.
Makes optimization harder to reason about.

Issue 7: Using Array Index as React Key
Description

key={index}

Impact
Causes incorrect component reuse when list order changes.
Leads to subtle rendering bugs.

Best Practice
Use a stable, unique identifier instead.

4. TypeScript Anti-patterns
Issue 8: Use of any Type

Description

const getPriority = (blockchain: any)

Impact
Eliminates compile-time safety.
Allows invalid values silently.

Why this is problematic
Increases risk of runtime bugs.
Makes code harder to maintain.

Issue 9: Inconsistent Data Flow Between Interfaces

Description
FormattedWalletBalance is defined but not consistently used.

Impact
Confusing data flow.
Harder to reason about which data shape is used where.

5. Code Quality & Maintainability Issues
Issue 10: Hard-coded Priority Values (Magic Numbers)

Description

return 100, 50, 30, 20

Impact
Difficult to modify or extend.
Business logic is scattered and implicit.
Why this is problematic
Violates maintainability and scalability principles.

6. Summary

The code contains:
Critical runtime bugs
Incorrect business logic
Inefficient data processing
React rendering anti-patterns
Weak TypeScript typing

These issues negatively affect correctness, performance, and maintainability, especially as the application scales.