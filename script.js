document.addEventListener('DOMContentLoaded', () => {
    const goalForm = document.getElementById('goalForm');
    const goalTableBody = document.getElementById('goalTableBody');
    const goalCountBadge = document.getElementById('goalCount');

    // Internal data store (In a real app, this would be your Java/Python API)
    let goals = [];

    // Function to render the table
    function renderTable() {
        goalTableBody.innerHTML = '';
        goalCountBadge.textContent = `${goals.length} Goals`;

        goals.forEach((item, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${item.name}</strong></td>
                <td>${item.goal}</td>
                <td>
                    <textarea class="form-control form-control-sm" id="appraisal-${index}" 
                        placeholder="Add your evidence..." ${item.status === 'Approved' ? 'disabled' : ''}>${item.appraisal}</textarea>
                </td>
                <td>
                    <span class="status-badge ${item.status === 'Approved' ? 'status-approved' : 'status-pending'}">
                        ${item.status}
                    </span>
                </td>
                <td>
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-primary" onclick="submitAppraisal(${index})" 
                            ${item.status === 'Approved' ? 'disabled' : ''}>Submit Appraisal</button>
                        <button class="btn btn-success" onclick="approveGoal(${index})" 
                            ${item.status === 'Approved' ? 'disabled' : ''}>Approve (Mgr)</button>
                    </div>
                </td>
            `;
            goalTableBody.appendChild(row);
        });
    }

    // Event: Handle Form Submission
    goalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('empName').value;
        const goal = document.getElementById('goalDesc').value;

        const newGoal = {
            name: name,
            goal: goal,
            appraisal: '',
            status: 'Pending'
        };

        goals.push(newGoal);
        goalForm.reset();
        renderTable();
        alert("Success! Goal has been successfully submitted.");
    });

    // Global function: Submit Self-Appraisal
    window.submitAppraisal = (index) => {
        const appraisalText = document.getElementById(`appraisal-${index}`).value;
        if (!appraisalText) {
            alert("Please enter some commentary or evidence.");
            return;
        }
        goals[index].appraisal = appraisalText;
        alert("Successfully Submitted! Your appraisal is ready for manager review.");
    };

    // Global function: Manager Approval
    window.approveGoal = (index) => {
        if (!goals[index].appraisal) {
            alert("Manager Note: Cannot approve a goal without employee self-appraisal.");
            return;
        }
        goals[index].status = 'Approved';
        renderTable();
        alert("Goal Approved successfully!");
    };
});