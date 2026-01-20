function toggleSub(plan) {
    const singleContent = document.getElementById('singleContent');
    const doubleContent = document.getElementById('doubleContent');
    const singleCard = document.getElementById('singleCard');
    const doubleCard = document.getElementById('doubleCard');
    const radioSingle = document.getElementById('radioSingle');
    const radioDouble = document.getElementById('radioDouble');

    if (plan === 'single') {
        singleContent.style.display = 'block';
        doubleContent.style.display = 'none';
        singleCard.classList.add('active');
        doubleCard.classList.remove('active');
        radioSingle.checked = true;
    } else {
        singleContent.style.display = 'none';
        doubleContent.style.display = 'block';
        singleCard.classList.remove('active');
        doubleCard.classList.add('active');
        radioDouble.checked = true;
    }
}

// Simple Gallery Image Switcher
function changeImg(src) {
    document.getElementById('mainImage').src = src;
}


