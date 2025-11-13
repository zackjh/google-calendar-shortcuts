function simulateKeydown(key, metaKey = false) {
  const event = new KeyboardEvent("keydown", { key: key, metaKey: metaKey });
  document.dispatchEvent(event);
}

let currentlySelected = null;

// Cmd+E - Focus on start/end time
document.addEventListener("keydown", (event) => {
  if (event.metaKey && event.key === "e") {
    event.preventDefault();

    // TODO: Implement this if-else logic in a more elegant manner - this is incredibly hard to read
    const currentUrl = window.location.href;
    if (
      currentUrl.startsWith(
        "https://calendar.google.com/calendar/u/0/r/eventedit/"
      )
    ) {
      // Currently on event editing page
      if (currentlySelected === "startTime") {
        document.querySelector("input[aria-label='End time']").focus();
        currentlySelected = "endTime";
      } else {
        document.querySelector("input[aria-label='Start time']").focus();
        currentlySelected = "startTime";
      }
    } else if (
      currentUrl.startsWith("https://calendar.google.com/calendar/u/0/r")
    ) {
      // Currently on calendar page
      try {
        if (currentlySelected === "startTime") {
          document.querySelector("[data-key='endTime']").focus();
          currentlySelected = "endTime";
        } else {
          document.querySelector("[data-key='startTime']").focus();
          currentlySelected = "startTime";
        }
      } catch (e) {
        console.log(`The error was: ${e}`);
      }
    }
  }
});

// Cmd+D - Duplicate event
document.addEventListener("keydown", (event) => {
  if (event.metaKey && event.key == "d") {
    event.preventDefault();
    // TODO: Remove
    console.log("Cmd+D keyboard shortcut was activated!");

    var simulatedEvent = new KeyboardEvent("keypress", {
      key: "a", // Specify the key you want to simulate
      keyCode: 65, // Optional: specify the key code
      which: 65, // Optional: specify the 'which' property
      charCode: 97, // Optional: specify the 'charCode' property
      ctrlKey: false, // Optional: specify modifier keys
      shiftKey: false,
      altKey: false,
      metaKey: false,
    });

    // Dispatch the event to document.body
    document.body.dispatchEvent(simulatedEvent);
  }
});

console.log("content-script.js ran successfully.");
