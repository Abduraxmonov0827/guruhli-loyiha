(() => {
  const allowKey = (event) => event.key === "F12" || event.keyCode === 123;
  const isRightMouse = (event) => event.button === 2;

  const isAllowedTarget = (target) => {
    if (!target || !target.closest) return false;
    return Boolean(
      target.closest("a[href]") ||
      target.closest("form button[type='submit']")
    );
  };

  const allowPointer = (event) => isRightMouse(event) || isAllowedTarget(event.target);

  document.addEventListener(
    "keydown",
    (event) => {
      if (!allowKey(event)) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true
  );

  document.addEventListener(
    "keyup",
    (event) => {
      if (!allowKey(event)) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true
  );

  document.addEventListener(
    "click",
    (event) => {
      if (!allowPointer(event)) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true
  );

  document.addEventListener(
    "mousedown",
    (event) => {
      if (!allowPointer(event)) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true
  );

  document.addEventListener(
    "mouseup",
    (event) => {
      if (!allowPointer(event)) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true
  );

  document.addEventListener(
    "touchstart",
    (event) => {
      if (!isAllowedTarget(event.target)) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    { capture: true, passive: false }
  );

  document.addEventListener(
    "touchend",
    (event) => {
      if (!isAllowedTarget(event.target)) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    { capture: true, passive: false }
  );
})();
