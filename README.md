# CivicStack - Government Tech Platform

A premium, production-ready platform for discovering government schemes. Featuring a deterministic eligibility engine and a semantic AI policy assistant.

## Features

-   **Deterministic Eligibility Engine**: Real-time rule evaluation based on user persona.
-   **Semantic AI Assistant**: RAG-based chat interface for querying policy complex documents.
-   **High-End UI**: Built with Next.js, Tailwinds CSS, and Framer Motion for a smooth gov-tech aesthetic.
-   **Grid-based Discovery**: Filter and search through national and state-level schemes.
-   **Dynamic Badges**: Visual indicators for Eligibility levels (Eligible, Partial, Not Eligible).

## Prerequisites

-   Node.js 18.x or higher
-   npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:
    `npm install`
3. Run the development server:
    `npm run dev`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

-   `/app`: Next.js App Router pages (Dashboard, Schemes, Wizard, Assistant)
-   `/components/layout`: Global navigation components (Sidebar)
-   `/components/schemes`: Logic for rendering scheme cards and filters
-   `/components/chat`: The RAG AI interface implementation
-   `/lib`: Core business logic, TypeScript interfaces, and the Eligibility Engine

## Tech Stack

-   **Framework**: Next.js 14 (App Router)
-   **Styling**: Tailwind CSS
-   **Animations**: Framer Motion
-   **Icons**: Lucide React
-   **Logic**: TypeScript

## Configuration

No extra environment variables are required for the demo run. For production AI integration, you would typically add `OPENAI_API_KEY` to an `.env` file to power the RAG backend.
