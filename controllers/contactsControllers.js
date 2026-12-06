import {
  listContacts,
  getContactById,
  removeContact,
  addContact,
  updateContacto
} from "../services/contactsServices.js";
import HttpError from "../helpers/HttpError.js";
import { ctrlWrapper } from "../helpers/ctrlWrapper.js";

export const getAllContacts = ctrlWrapper(async (req, res) => {
        const contacts = await listContacts();
        res.json(contacts);
});

export const getOneContact = ctrlWrapper(async (req, res) => {
        const contact = await getContactById(req.params.id);
        if (!contact) {
            throw HttpError(404);
        }
        res.json(contact);
})

export const deleteContact = ctrlWrapper(async (req, res) => {
        const removedContact = await removeContact(req.params.id);
        if (!removedContact) {
            throw HttpError(404);
        }
        res.json(removedContact);
})

export const createContact = ctrlWrapper(async (req, res) => {
        const { name, email, phone } = req.body;
        const newContact = await addContact(name, email, phone);
        res.status(201).json(newContact);
})

export const updateContact = ctrlWrapper(async (req, res) => {
        const { name, email, phone } = req.body;
        const updatedContact = await updateContacto(req.params.id, { name, email, phone });
        if (!updatedContact) {
            throw HttpError(404);
        }
        res.json(updatedContact);
})
