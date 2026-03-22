/**
 * basiraui/router — Built-in Lightweight Router
 */
import * as React from "react";

export interface RouteProps {
  /** URL path pattern (e.g. "/", "/settings", "/users/:id"). */
  path: string;
  /** Component to render when the path matches. */
  component: React.ComponentType<{ params: Record<string, string> }>;
  /** If true, the path must match exactly. Default: true. */
  exact?: boolean;
}

export interface RouterProps {
  children: React.ReactNode;
  /** Base path prefix for all routes. Default: "/" */
  basePath?: string;
}

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** The destination path. */
  to: string;
  /** Replace the current history entry instead of pushing. */
  replace?: boolean;
}

/** Router context provider — wrap your app in this. */
export declare const Router: React.FC<RouterProps>;

/** Defines a single route. */
export declare const Route: React.FC<RouteProps>;

/** Client-side navigation link. */
export declare const Link: React.FC<LinkProps>;

/** Programmatic navigation hook. */
export declare function useNavigate(): (to: string, options?: { replace?: boolean }) => void;

/** Get the current route parameters. */
export declare function useParams<T extends Record<string, string> = Record<string, string>>(): T;

/** Get the current pathname. */
export declare function useLocation(): { pathname: string; search: string; hash: string };
