function analyzeResume() {
  let fileInput = document.getElementById("resumeUpload");
  let resultDiv = document.getElementById("result");

  if (fileInput.files.length === 0) {
    resultDiv.innerHTML = "⚠️ Please upload a resume file first!";
    resultDiv.style.color = "red";
  } else {
    let fileName = fileInput.files[0].name;
    resultDiv.innerHTML = "✅ Resume '" + fileName + "' uploaded successfully!<br>" +
                          "✨ Feedback: Your resume looks good. Try adding more skills section.";
    resultDiv.style.color = "green";
  }
}
