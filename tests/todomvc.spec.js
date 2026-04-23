const { test, expect } = require('@playwright/test');
const { TodoPage } = require('../pages/TodoPage');
const { todoData } = require('../test-data/todos');
const { routes } = require('../test-data/routes');

test.describe('TodoMVC assessment', () => {
  test('Add and complete todos', async ({ page }) => {
    const todoPage = new TodoPage(page);
    const { firstTodo, secondTodo } = todoData.addAndComplete;

    await todoPage.goto();

    await todoPage.addTodo(firstTodo);
    await todoPage.addTodo(secondTodo);

    await todoPage.assertTotalItems(2);
    await todoPage.assertItemsLeft(2);

    await expect(todoPage.todoToggle(firstTodo)).not.toBeChecked();
    await expect(todoPage.todoToggle(secondTodo)).not.toBeChecked();

    await todoPage.toggleTodo(firstTodo);

    await expect(todoPage.todoItem(firstTodo)).toHaveClass(/completed/);
    await expect(todoPage.todoToggle(firstTodo)).toBeChecked();
    await todoPage.assertItemsLeft(1);

    await expect(todoPage.todoItem(secondTodo)).not.toHaveClass(/completed/);
    await expect(todoPage.todoToggle(secondTodo)).not.toBeChecked();
  });

  test('Filter behaviour is correct', async ({ page }) => {
    const todoPage = new TodoPage(page);
    const { taskA, taskB, taskC } = todoData.filterScenario;

    await todoPage.goto();

    await todoPage.addTodo(taskA);
    await todoPage.addTodo(taskB);
    await todoPage.addTodo(taskC);

    await todoPage.assertTotalItems(3);
    await todoPage.assertItemsLeft(3);

    await todoPage.toggleTodo(taskB);

    await expect(todoPage.todoItem(taskB)).toHaveClass(/completed/);
    await todoPage.assertItemsLeft(2);

    await todoPage.filterLink('Active').click();
    await todoPage.assertSelectedFilter('Active', routes.active);

    await todoPage.assertTotalItems(2);
    await expect(todoPage.todoItem(taskA)).toBeVisible();
    await expect(todoPage.todoItem(taskC)).toBeVisible();
    await expect(todoPage.todoItem(taskB)).toHaveCount(0);

    await todoPage.filterLink('Completed').click();
    await todoPage.assertSelectedFilter('Completed', routes.completed);

    await todoPage.assertTotalItems(1);
    await expect(todoPage.todoItem(taskB)).toBeVisible();
    await expect(todoPage.todoItem(taskA)).toHaveCount(0);
    await expect(todoPage.todoItem(taskC)).toHaveCount(0);

    await todoPage.filterLink('All').click();
    await todoPage.assertSelectedFilter('All', routes.all);

    await todoPage.assertTotalItems(3);

    await expect(todoPage.todoToggle(taskA)).not.toBeChecked();
    await expect(todoPage.todoToggle(taskB)).toBeChecked();
    await expect(todoPage.todoToggle(taskC)).not.toBeChecked();
  });
});