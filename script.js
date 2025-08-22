// Load saved habits from localStorage OR start empty
let habits = JSON.parse(localStorage.getItem("habits")) || [];

// Save habits to localStorage
function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

// Add a new habit
function addHabit() {
  const habitInput = document.getElementById("habitInput");
  const habitName = habitInput.value.trim();

  if (habitName === "") {
    alert("Please enter a habit!");
    return;
  }

  // Each habit has a name + 7 days status (false = not done)
  const newHabit = {
    name: habitName,
    days: [false, false, false, false, false, false, false]
  };

  habits.push(newHabit);
  saveHabits();

  habitInput.value = ""; // clear input
  renderHabits(); // update screen
}

// Toggle a day (done / not done)
function toggleDay(habitIndex, dayIndex) {
  habits[habitIndex].days[dayIndex] = !habits[habitIndex].days[dayIndex];
  saveHabits();
  renderHabits();
}

// Calculate streak (longest sequence of "done" from start or latest)
function calculateStreak(days) {
  let streak = 0;
  let current = 0;

  for (let i = 0; i < days.length; i++) {
    if (days[i]) {
      current++;
      if (current > streak) streak = current;
    } else {
      current = 0; // reset when missed
    }
  }
  return streak;
}

// Show habits on the page
function renderHabits() {
  const habitList = document.getElementById("habitList");
  habitList.innerHTML = ""; // clear old list

  habits.forEach((habit, habitIndex) => {
    // Habit container
    const habitDiv = document.createElement("div");
    habitDiv.className = "habit";

    // Habit name
    const title = document.createElement("h3");
    title.textContent = habit.name;
    habitDiv.appendChild(title);

    // 7 days tracker
    const daysDiv = document.createElement("div");
    daysDiv.className = "days";

    const dayNames = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
    dayNames.forEach((day, dayIndex) => {
      const dayBtn = document.createElement("div");
      dayBtn.className = "day";
      dayBtn.textContent = day;

      // If already done, make it green
      if (habit.days[dayIndex]) {
        dayBtn.classList.add("done");
      }

      // When clicked, toggle status
      dayBtn.onclick = () => toggleDay(habitIndex, dayIndex);

      daysDiv.appendChild(dayBtn);
    });

    habitDiv.appendChild(daysDiv);

    // Add streak info
    const streakDiv = document.createElement("p");
    streakDiv.textContent = "🔥 Streak: " + calculateStreak(habit.days) + " days";
    habitDiv.appendChild(streakDiv);

    habitList.appendChild(habitDiv);
  });
}

// First load
renderHabits();
