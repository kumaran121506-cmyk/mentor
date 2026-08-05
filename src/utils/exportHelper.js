export const exportStudentsToCSV = (students) => {
  const headers = [
    "ID", "Name", "Roll Number", "Department", "Year",
    "Attendance Today", "Task Status", "Today Progress (%)",
    "Weekly Attendance (%)", "CGPA", "Mentor Remarks", "Flagged", "Last Updated"
  ];

  const rows = students.map(s => [
    s.id,
    `"${s.name}"`,
    `"${s.rollNumber}"`,
    `"${s.department}"`,
    `"${s.year}"`,
    `"${s.attendanceToday}"`,
    `"${s.taskStatus}"`,
    s.todayProgress,
    s.weeklyAttendance,
    s.cgpa,
    `"${(s.remarks || '').replace(/"/g, '""')}"`,
    s.flagged ? "YES" : "NO",
    `"${s.lastUpdated}"`
  ]);

  const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `Mentor_Student_Report_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
