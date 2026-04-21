const { test, expect } = require('@playwright/test');
const { TodoPage } = require('../pages/TodoPage');
const { todoData } = require('../test-data/todos');

test.describe('TodoMVC assessment', () => {
  test('Add and complete todos', async ({ page }) => {
    const todoPage = new TodoPage(page);
    const { firstTodo, secondTodo } = todoData.addAndComplete;

    await todoPage.goto();

    await todoPage.addTodo(firstTodo);
    await todoPage.addTodo(secondTodo);

    await expect(todoPage.todoItems).toHaveCount(2);
    await expect(todoPage.todoCount).toHaveText('2 items left');

    await expect(todoPage.todoItem(firstTodo)).toBeVisible();
    await expect(todoPage.todoItem(secondTodo)).toBeVisible();

    await expect(todoPage.todoToggle(firstTodo)).not.toBeChecked();
    await expect(todoPage.todoToggle(secondTodo)).not.toBeChecked();

    await todoPage.toggleTodo(firstTodo);

    await expect(todoPage.todoItem(firstTodo)).toHaveClass(/completed/);
    await expect(todoPage.todoCount).toHaveText('1 item left');

    await expect(todoPage.todoToggle(secondTodo)).not.toBeChecked();
    await expect(todoPage.todoItem(secondTodo)).not.toHaveClass(/completed/);
  });

  test('Filter behaviour is correct', async ({ page }) => {
    const todoPage = new TodoPage(page);
    const { taskA, taskB, taskC } = todoData.filterScenario;

    await todoPage.goto();

    await todoPage.addTodo(taskA);
    await todoPage.addTodo(taskB);
    await todoPage.addTodo(taskC);

    await expect(todoPage.todoItems).toHaveCount(3);
    await expect(todoPage.todoCount).toHaveText('3 items left');

    await todoPage.toggleTodo(taskB);

    await expect(todoPage.todoItem(taskB)).toHaveClass(/completed/);
    await expect(todoPage.todoCount).toHaveText('2 items left');

    await expect(todoPage.todoToggle(taskA)).not.toBeChecked();
    await expect(todoPage.todoToggle(taskC)).not.toBeChecked();

    await todoPage.filterLink('Active').click();
    await todoPage.assertSelectedFilter(
      'Active',
      'https://demo.playwright.dev/todomvc/#/active'
    );

    await expect(todoPage.todoItems).toHaveCount(2);
    await expect(todoPage.todoItem(taskA)).toBeVisible();
    await expect(todoPage.todoItem(taskC)).toBeVisible();
    await expect(todoPage.todoItem(taskB)).toHaveCount(0);

    await todoPage.filterLink('Completed').click();
    await todoPage.assertSelectedFilter(
      'Completed',
      'https://demo.playwright.dev/todomvc/#/completed'
    );

    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItem(taskB)).toBeVisible();
    await expect(todoPage.todoItem(taskA)).toHaveCount(0);
    await expect(todoPage.todoItem(taskC)).toHaveCount(0);

    await todoPage.filterLink('All').click();
    await todoPage.assertSelectedFilter(
      'All',
      'https://demo.playwright.dev/todomvc/#/'
    );

    await expect(todoPage.todoItems).toHaveCount(3);
    await expect(todoPage.todoItem(taskA)).toBeVisible();
    await expect(todoPage.todoItem(taskB)).toBeVisible();
    await expect(todoPage.todoItem(taskC)).toBeVisible();

    await expect(todoPage.todoToggle(taskA)).not.toBeChecked();
    await expect(todoPage.todoToggle(taskB)).toBeChecked();
    await expect(todoPage.todoToggle(taskC)).not.toBeChecked();
  });
});