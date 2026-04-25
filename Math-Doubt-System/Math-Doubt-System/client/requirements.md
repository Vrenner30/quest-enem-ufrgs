## Packages
framer-motion | Smooth transitions and layout animations
lucide-react | Beautiful icons for UI elements
clsx | Utility for conditional class names (standard in stack)
tailwind-merge | Utility for merging tailwind classes (standard in stack)

## Notes
External API: https://api.enem.dev/v1/exams/{year}/questions
API fetches must happen on client side for questions, then filtered for 'matematica'.
Votes are stored in local backend via /api/tickets/vote.
Ranking is fetched from /api/tickets.
