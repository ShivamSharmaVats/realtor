const authConfig = {
  providers: [],
  pages: {
    signIn: "/signin",
  },
  session: { strategy: "jwt" as const },
};

export default authConfig;
