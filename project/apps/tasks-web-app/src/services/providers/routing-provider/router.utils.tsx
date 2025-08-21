import { redirect } from "react-router-dom";

export const redirectToAgenda = async () => {
  throw redirect("/agenda");
};
