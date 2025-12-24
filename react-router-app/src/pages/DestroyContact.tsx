import { ActionFunction, redirect } from "react-router-dom";
import { deleteContact } from "../api/contactsApi";

const DestroyContactAction: ActionFunction = async ({ params }) => {
  console.log("DestroyContactAction called with params:", params);
  const contactId = params.contactId;
  await deleteContact(contactId!);
  return redirect("/contacts");
};

export default DestroyContactAction;
