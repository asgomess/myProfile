function render() {
    const container = document.querySelector('#container');
    container.innerHTML = ''; // Clear the container

    // 1. Create the Profile Card element
    const profileCard = document.createElement('div');
    profileCard.className = 'profile-presentation-card interactive-card';

    const photo = document.createElement('div');
    photo.className = 'containerPhoto';

    // 2. Set the content (Family, Origins, Study Area)
    profileCard.innerHTML = `
    <div class="card-horizontal-layout">
        <div class="profile-text-content">
            <p class="profile-tagline">Personal Profile</p>
            <h2 class="profile-name">Andrew Gomes</h2>
            <p class="profile-desc">Exploring fields of data science and design.FullStack dev bootcamping, focused on API integration. </p>
        
            <div class="profile-footer">
                <span class="action-text">View Full Details →</span>
            </div>
        </div>

        <div class="profile-avatar">
            <div class="containerPhoto">
                <img src="img/cv_final_2.jpg" alt="Profile" class="profile-img">
            </div>     
        </div>
    </div>
`;

    // 3. Navigation Event
    // This makes the whole card clickable for your future page
    profileCard.addEventListener('click', () => {
        console.log("Redirecting to detailed profile...");
        // window.location.href = '/detailed-info'; // Replace with your future URL
    });

    // 4. Attach to parent
    container.appendChild(profileCard);
    profileCard.appendChild(containerPhoto);
}

export default { render };