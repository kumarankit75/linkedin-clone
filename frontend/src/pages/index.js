import { useEffect } from "react";
import Router from "next/router";
import { getToken } from "../utils/auth";

export default function Home() {
  useEffect(() => {
    const token = getToken();

    if (token) {
      Router.replace("/feed");
    } else {
      Router.replace("/login");
    }
  }, []);

  return null;
}
