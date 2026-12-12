const loadBtn =
  document.getElementById(
    "loadBtn"
  );

loadBtn.addEventListener(
  "click",
  async () => {

    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await fetch(
        "/organizer",
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

    const data =
      await response.json();

    document.getElementById(
      "message"
    ).textContent =
      data.message ||
      data.error;

  }
);