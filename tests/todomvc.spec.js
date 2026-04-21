const { test, expect } = require('@playwright/test');

test.describe('TodoMVC assessment', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/todomvc/#');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  async function addTodo(page, text) {
    const newTodoInput = page.getByPlaceholder('What needs to be done?');
    await newTodoInput.fill(text);
    await newTodoInput.press('Enter');
  }

  function todoItems(page) {
    return page.locator('.todo-list li');
  }

  function todoItem(page, text) {
    return page.locator('.todo-list li', {
      has: page.getByText(text, { exact: true }),
    });
  }

  async function toggleTodo(page, text) {
    await todoItem(page, text).locator('.toggle').check();
  }

  test('Add and complete todos', async ({ page }) => {
    await addTodo(page, 'Buy milk');
    await addTodo(page, 'Write Playwright test');

    await expect(todoItems(page)).toHaveCount(2);
    await expect(page.locator('.todo-count')).toContainText('2 items left');

    await toggleTodo(page, 'Buy milk');

    await expect(todoItem(page, 'Buy milk')).toHaveClass(/completed/);
    await expect(page.locator('.todo-count')).toContainText('1 item left');
    await expect(todoItem(page, 'Write Playwright test')).not.toHaveClass(/completed/);
  });

  test('Filter behaviour is correct', async ({ page }) => {
    await addTodo(page, 'Task A');
    await addTodo(page, 'Task B');
    await addTodo(page, 'Task C');

    await toggleTodo(page, 'Task B');

    await page.getByRole('link', { name: 'Active' }).click();

    await expect(todoItems(page)).toHaveCount(2);
    await expect(todoItem(page, 'Task A')).toBeVisible();
    await expect(todoItem(page, 'Task C')).toBeVisible();
    await expect(todoItem(page, 'Task B')).toHaveCount(0);

    await page.getByRole('link', { name: 'Completed' }).click();

    await expect(todoItems(page)).toHaveCount(1);
    await expect(todoItem(page, 'Task B')).toBeVisible();
    await expect(todoItem(page, 'Task A')).toHaveCount(0);
    await expect(todoItem(page, 'Task C')).toHaveCount(0);

    await page.getByRole('link', { name: 'All' }).click();

    await expect(todoItems(page)).toHaveCount(3);
    await expect(todoItem(page, 'Task A')).toBeVisible();
    await expect(todoItem(page, 'Task B')).toBeVisible();
    await expect(todoItem(page, 'Task C')).toBeVisible();
  });
});