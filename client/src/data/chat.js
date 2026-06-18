export const quickPrompts = [
  'Design a SaaS dashboard homepage',
  'Explain React hooks with examples',
  'Write a product launch announcement',
  'Create a Tailwind pricing section',
]

export function createNewConversation() {
  return {
    id: crypto.randomUUID(),
    title: 'New chat',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    messages: [],
  }
}
