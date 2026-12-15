---
title: "Why Old-School Markov Chains Still Shine for AI Agent Trajectories"
date: 2025-08-20
category: "Ideas"
summary: "Connecting web clickstream path attribution with modern multi-step AI agent state evaluation using Discrete-Time Markov Chains."
tags: ["AI Agents", "Markov Chains", "Python"]
---

Back when I built a Python library for automotive user path analysis, the goal was simple: estimate the probability of a visitor reaching a conversion state from a sequence of page clicks.

Fast-forward to multi-step AI agents: an agent calling tools, retrying, and transitioning between reasoning states produces a very similar state-transition graph. Modeling those trajectories with **Discrete-Time Markov Chains (DTMC)** gives fast, interpretable diagnostics on where loops happen and which paths succeed — which is why I packaged and open-sourced [`Navigation-path-prediction-and-probability`](https://github.com/visitishan/Navigation-path-prediction-and-probability).
