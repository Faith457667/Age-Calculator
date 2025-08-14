
    function calculateAge() {
      const dobInput = document.getElementById("dateOfBirth").value;
      const resultDiv = document.getElementById("result");

      if (!dobInput) {
        resultDiv.style.color = "red";
        resultDiv.style.fontSize = 200;
        resultDiv.innerHTML = "Please enter your date of birth.";
        return;
      }

      const birthDate = new Date(dobInput);
      const today = new Date();

      if (birthDate > today) {
        resultDiv.style.color = "red";
        resultDiv.innerHTML = "Birth date cannot be in the future.";
        return;
      }

      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      const dayDiff = today.getDate() - birthDate.getDate();

      if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
      }

      resultDiv.style.color = "black";
      resultDiv.innerHTML = `You are ${age} year${age !== 1 ? "s" : ""} old.`;
    }

    function resetForm() {
      document.getElementById("dateOfBirth").value = "";
      document.getElementById("result").innerHTML = "";
    }
  
