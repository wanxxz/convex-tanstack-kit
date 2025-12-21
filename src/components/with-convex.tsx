import { ConvexClient } from 'convex/browser'
import { createContext, type PropsWithChildren } from 'react'

const convexClient = new ConvexClient(import.meta.env.VITE_CONVEX_URL)
export const ConvexContext = createContext(convexClient)

export function WithConvex(props: PropsWithChildren) {
  return <ConvexContext value={convexClient}>{props.children}</ConvexContext>
}
