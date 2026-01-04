import { Board } from "../types";
import { generateId } from "./idGenerator";

export const createInitialBoard = (): Board => ({
   id: generateId(),
   title: "Demo Board",
   lists: [
      {
         id: generateId(),
         title: "To Do",
         cards: [
            {
               id: generateId(),
               title: "Research project requirements",
               comments: [
                  {
                     id: generateId(),
                     text: "Check the documentation first",
                     createdAt: new Date(),
                  },
               ],
            },
            {
               id: generateId(),
               title: "Set up development environment",
               comments: [],
            },
            {
               id: generateId(),
               title: "Create project structure",
               comments: [],
            },
         ],
      },
      {
         id: generateId(),
         title: "In Progress",
         cards: [
            {
               id: generateId(),
               title: "Implement drag and drop",
               comments: [
                  {
                     id: generateId(),
                     text: "Using @dnd-kit library",
                     createdAt: new Date(),
                  },
               ],
            },
            {
               id: generateId(),
               title: "Design UI components",
               comments: [],
            },
         ],
      },
      {
         id: generateId(),
         title: "Done",
         cards: [
            {
               id: generateId(),
               title: "Project initialization",
               comments: [
                  {
                     id: generateId(),
                     text: "Next.js with TypeScript configured",
                     createdAt: new Date(),
                  },
                  {
                     id: generateId(),
                     text: "SCSS setup complete",
                     createdAt: new Date(),
                  },
               ],
            },
         ],
      },
   ],
});
