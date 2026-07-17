document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('locationModal');
    const manualBtn = document.getElementById('manualLocationBtn');
    const closeBtn = document.getElementById('closeModal');
    const saveBtn = document.getElementById('saveLocationBtn');
    const govSelect = document.getElementById('govSelect');

    manualBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    saveBtn.addEventListener('click', () => {
        const selectedGov = govSelect.value;
        const locationText = document.getElementById('locationText');
        const mainTemp = document.getElementById('mainTemp');
        const mainCondition = document.getElementById('mainCondition');

        if (selectedGov === "Cairo") {
            locationText.innerText = "القاهرة";
            mainTemp.innerText = "32°";
            mainCondition.innerText = "صافي";
        } else if (selectedGov === "Giza") {
            locationText.innerText = "الجيزة";
            mainTemp.innerText = "30°";
            mainCondition.innerText = "غائم جزئياً";
        } else if (selectedGov === "Alex") {
            locationText.innerText = "الإسكندرية";
            mainTemp.innerText = "28°";
            mainCondition.innerText = "مشمس";
        }

        modal.style.display = 'none';
    });
});