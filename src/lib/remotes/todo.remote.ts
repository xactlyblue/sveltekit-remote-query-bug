import { command, getRequestEvent, query } from "$app/server";
import type { Cookies } from "@sveltejs/kit";
import z from "zod";

// Comment and uncomment this line to simulate a code change
const helloWorld = () => console.log("Hello world!");

const todoListSchema = z.record(z.uuid(), z.string());

type TodoList = z.infer<typeof todoListSchema>;

function getTodoList(cookies: Cookies): TodoList {
	const cookie = cookies.get('todo_list');

	if (!cookie)
		return {};

	return todoListSchema.parse(JSON.parse(cookie));
}

function updateTodoList(cookies: Cookies, data: TodoList) {
	cookies.set('todo_list', JSON.stringify(data), { path: "/" });
}

export const getItems = query(async (): Promise<TodoList> => {
	const { cookies } = getRequestEvent();

	return getTodoList(cookies);
});

export const addItem = command(z.string(), async (name) => {
	const { cookies } = getRequestEvent();
	const items = getTodoList(cookies);

	items[crypto.randomUUID()] = name;

	updateTodoList(cookies, items);

	await getItems().refresh();
});

export const removeItem = command(z.uuid(), async (uuid) => {
	const { cookies } = getRequestEvent();
	const items = getTodoList(cookies);

	delete items[uuid];

	updateTodoList(cookies, items);

	await getItems().refresh();
});
