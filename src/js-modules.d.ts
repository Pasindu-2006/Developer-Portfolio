/**
 * Allow TypeScript to import the plain-JS data files and JSX
 * components used in this project (see README: "JSX / JavaScript").
 */
declare module "*.js" {
  const value: any;
  export default value;
  export const useTheme: any;
  export const useActiveSection: any;
}

declare module "*.jsx" {
  const Component: any;
  export default Component;
}
