# From Zero to GenLayer: Build a Dispute Resolver dApp

## 🧠 Introduction

Most blockchains are great at handling objective data.

But what about subjective problems like:
- Who won a debate?
- Did a freelancer deliver good work?

This is where GenLayer comes in.

GenLayer introduces:
- Optimistic Democracy Consensus
- Equivalence Principle

These allow us to build applications that deal with real-world ambiguity.

---

## ⚙️ Setup

1. Open GenLayer Studio
2. Create a new project
3. Add the contract from `contract/dispute.py`

---

## 🧠 Writing the Intelligent Contract

Unlike Solidity, GenLayer allows Python-based contracts.

In our contract:
- Users submit disputes
- Each dispute contains two claims
- The system evaluates and selects a winner

The key function is:

```python
evaluate_claims()