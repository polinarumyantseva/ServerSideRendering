import type { AppProps, AppContext } from "next/app";
import { trpc } from "@/shared/api";
import { SessionProvider, getSession } from "next-auth/react";
import { Header } from "@/shared/ui/header";

import "@/app/global.css";

function App({ Component, pageProps }: AppProps) {
  return (
    <SessionProvider session={pageProps.session}>
      <div className="min-h-screen">
        <Header />
        <div className="mx-auto max-w-4xl px-4 py-8">
          <Component {...pageProps} />
        </div>
      </div>
    </SessionProvider>
  );
}

App.getInitialProps = async (ctx: AppContext) => {
  return {
    pageProps: {
      session: await getSession(ctx.ctx),
    },
  };
};

export default trpc.withTRPC(App);
