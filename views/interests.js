const getInterestsHtml = () => {
    const interestsData = [
        { id: 1, name: 'Programování' },
        { id: 2, name: 'Čtení sci-fi' },
        { id: 3, name: 'Cyklistika' },
        { id: 4, name: 'Hudba' }
    ];

    const listItems = interestsData.map(interest => `<li>${interest.name}</li>`).join('');

    return `
        <div class="interests-section">
            <h2>Zájmy</h2>
            <ul>
                ${listItems}
            </ul>
        </div>
    `;
};
