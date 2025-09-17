Book Management Dashboard

Professional dashboard to manage books (CRUD, search, filters, pagination) built with modern React tooling and a polished UI.

Reference: [Latest AI](https://www.linkedin.com/company/letest-ai/posts/?feedView=all) Assignment

Tech Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui components (Button, Dialog, Input, Select, Table, Badge, Skeleton, Tooltip, Sonner)
- Forms and validation: react-hook-form + zod
- Server state: @tanstack/react-query (queries, mutations, cache invalidation)
- Data grid: @tanstack/react-table
- Icons: lucide-react
- Mock API: json-server

Getting Started

1. Install dependencies

```bash
npm install
```

2. Configure environment
   Create a `.env.local` file in the project root:

```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

3. Start mock API (json-server)

```bash
npm run mock:api
# Books endpoint → http://localhost:4000/books
```

4. Start the development server

```bash
npm run dev
# App → http://localhost:3000
```

Features

- List of books with Title, Author, Genre, Year, Status
- Pagination (10 per page) powered by TanStack Table
- Search by title/author
- Genre/Status filters; disabled states with helpful tooltips when no data
- Add/Edit book in a Dialog with zod-backed validation
- Delete with confirmation dialog
- Toast notifications for success/error states
- Loading skeletons tied to React Query `isLoading`/`isFetching`
- Theme toggle (light/dark) with persistence
- Design tokens via CSS variables defined in `src/app/globals.css`

Scripts

- `npm run dev` → start Next.js dev server
- `npm run mock:api` → start json-server on port 4000

Screenshots

![Dashboard — List](public/image1.png)

![Create/Edit Dialog](public/image2.png)

![Confirmation popup for Delete](public/image3.png)
