# Basic experiment of Google Gemini API integration

## The reason for this project

This project was done as a way to go a step further into my use and knowledge about AIs. As i have been using AIs to help me with multiple things lately, I felt the need to deepen my skills and learn more.

## What it does

A simple Node Script that:

1. Receives a question by cmd or use a default question.
2. Send this question to the Google Gemini API using the official SDK.
3. Receives and print the answer in the terminal.

## What I learnt with this project

- How to structure a call to an LLM API, using SDK.
- The difference between using a model by chat interface and integrate it in an application, including error handling and configuration.

## How to run

```bash
npm install
cp .env.example .env
# Add your Gemini API key at .env file
npm start
```

Or passing a customized question:

```bash
node index.js "Your question"
```
