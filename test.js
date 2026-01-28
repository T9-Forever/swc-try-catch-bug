async function bugCase() {
  const c = someObj?.foo?.bar;
  try {
    await fetch("/api");
  } catch ({ response: { data } }) {
    if (data.reason) {
      console.error(data.reason);
    }
  }

  return { c };
}

bugCase();
