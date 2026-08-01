const totalEl = document.getElementById("totalBusinesses");
const myEl = document.getElementById("myBusinesses");


let barChart, pieChart;

async function loadStats() {
    try {
        const res = await fetch("http://localhost:5000/api/business");
        const data = await res.json();

        renderStats(data);

    } catch (err) {
        console.error(err);
    }
}

function renderStats(allBusinesses) {

    const currentUser = localStorage.getItem("loggedInUser");

    totalEl.textContent = allBusinesses.length;

    const myCount = allBusinesses.filter(b =>
        b.createdBy === currentUser
    ).length;

    myEl.textContent = myCount;

    

    // CATEGORY COUNT
    const categoryMap = {};

    allBusinesses.forEach(b => {
        const cat = b.category || "Other";
        categoryMap[cat] = (categoryMap[cat] || 0) + 1;
    });

    createCharts(categoryMap);
}

function createCharts(data) {

    const labels = Object.keys(data);
    const values = Object.values(data);

    // DESTROY OLD
    if (barChart) barChart.destroy();
    if (pieChart) pieChart.destroy();

    // ===== BAR CHART =====
    const ctx1 = document.getElementById("categoryChart");
    

    barChart = new Chart(ctx1, {
        type: "bar",
        data: {
            labels,
            datasets: [{
                label: "Businesses",
                data: values,
                backgroundColor: "#3b82f6",
                borderRadius: 10
            }]
        },
        options: {
            plugins: {
                legend: {
                    labels: { color: "white" }
                }
            },
            scales: {
                x: { ticks: { color: "white" } },
                y: { ticks: { color: "white" } }
            }
        }
    });

    // ===== PIE CHART =====
    const ctx2 = document.getElementById("pieChart");

    pieChart = new Chart(ctx2, {
        type: "doughnut",
        data: {
            labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    "#3b82f6",
                    "#60a5fa",
                    "#1d4ed8",
                    "#2563eb",
                    "#93c5fd"
                ]
            }]
        },
        options: {
            plugins: {
                legend: {
                    labels: { color: "white" }
                }
            }
        }
    });
}

loadStats();