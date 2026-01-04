"use client";

import { Board, BoardHeader } from "./components/Board";

export default function Home() {
   return (
      <main className="app-container">
         <BoardHeader />
         <Board />
      </main>
   );
}
