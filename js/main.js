class Student {
  #sub1 = 0;
  #sub2 = 0;
  #sub3 = 0;
  #attendance = 0;

  constructor(name, sub1, sub2, sub3, attendance) {
    this.name = name;
    this.sub1 = sub1;
    this.sub2 = sub2;
    this.sub3 = sub3;
    this.attendance = attendance;
  }

  #checkValue(val, label) {
    if (val === "" || val === null || val === undefined) {
      throw new Error(`يرجى عدم ترك حقل "${label}" فارغاً.`);
    }
    const num = Number(val);
    if (Number.isNaN(num) || num < 0 || num > 100) {
      throw new Error(`قيمة "${label}" يجب أن تكون بين 0 و 100.`);
    }
    return num;
  }

  get sub1() {
    return this.#sub1;
  }

  set sub1(val) {
    this.#sub1 = this.#checkValue(val, "المادة 1");
  }

  get sub2() {
    return this.#sub2;
  }

  set sub2(val) {
    this.#sub2 = this.#checkValue(val, "المادة 2");
  }

  get sub3() {
    return this.#sub3;
  }

  set sub3(val) {
    this.#sub3 = this.#checkValue(val, "المادة 3");
  }

  get attendance() {
    return this.#attendance;
  }

  set attendance(val) {
    this.#attendance = this.#checkValue(val, "نسبة الحضور");
  }

  get average() {
    return (this.#sub1 + this.#sub2 + this.#sub3) / 3;
  }
}

const studentsList = [];

const nameInput = document.getElementById("studentName");
const sub1Input = document.getElementById("sub1");
const sub2Input = document.getElementById("sub2");
const sub3Input = document.getElementById("sub3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsDisplay = document.getElementById("studentsDisplay");
const reportBox = document.getElementById("reportBox");

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.remove("d-none");
}

function hideError() {
  errorBox.textContent = "";
  errorBox.classList.add("d-none");
}

function clearForm() {
  nameInput.value = "";
  sub1Input.value = "";
  sub2Input.value = "";
  sub3Input.value = "";
  attendanceInput.value = "";
}

function renderStudents() {
  if (studentsList.length === 0) {
    studentsDisplay.innerHTML = `<p class="text-muted mb-0">لا يوجد طلاب مضافون بعد.</p>`;
    return;
  }

  studentsDisplay.innerHTML = studentsList
    .map(
      (student, idx) => `
        <div class="list-group-item d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div>
            <strong>${idx + 1}. ${student.name}</strong>
            <div class="small text-muted">
              الدرجات: ${student.sub1}، ${student.sub2}، ${student.sub3} | الحضور: ${student.attendance}%
            </div>
          </div>
          <span class="badge bg-primary rounded-pill">
            المتوسط: ${student.average.toFixed(2)}
          </span>
        </div>
      `
    )
    .join("");
}

addStudentBtn.onclick = function () {
  hideError();
  try {
    const name = nameInput.value.trim();
    if (name === "") {
      throw new Error("يرجى إدخال اسم الطالب.");
    }

    const student = new Student(
      name,
      sub1Input.value,
      sub2Input.value,
      sub3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);
    renderStudents();
    clearForm();
  } catch (error) {
    showError(error.message);
  }
};

mercyBtn.onclick = function () {
  hideError();

  const struggling = studentsList.filter(s => s.average >= 40 && s.average <= 49);
  const upgraded = struggling.map(s => s.average + 5);
  const totalUpgraded = upgraded.reduce((sum, avg) => sum + avg, 0);

  let avgAfterMercy = 0;
  if (struggling.length > 0) {
    avgAfterMercy = totalUpgraded / struggling.length;
  }

  const strugglingNames =
    struggling.length > 0
      ? struggling.map(s => s.name).join("، ")
      : "لا يوجد طلاب متعثرون (من 40 إلى 49)";

  reportBox.innerHTML = `
    <p class="mb-2"><strong>عدد الطلاب المتعثرين:</strong> ${struggling.length}</p>
    <p class="mb-2"><strong>أسماء الطلاب المتعثرين:</strong> ${strugglingNames}</p>
    <p class="mb-0"><strong>المتوسط العام لدرجاتهم بعد الرأفة:</strong> ${avgAfterMercy.toFixed(2)}</p>
  `;
};
    
