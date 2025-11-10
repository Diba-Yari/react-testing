// explain the difference between getBy, findBy, queryBy:


// they find elements in a test.
// getBy looks for an element right away. If it cannot find the element, it throws an error immediately.
// findBy waits for the element to appear, because it works with asynchronous actions like loading data or waiting for a component to update. It returns a promise, so you usually write await before it.
// queryBy also looks for the element right away, but it does not throw an error if the element is not there — it just returns null.
// So, you use getBy when the element should already be on the screen, findBy when the element will appear later, and queryBy when you want to check that something is not on the screen.