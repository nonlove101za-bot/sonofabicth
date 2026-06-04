document.addEventListener('DOMContentLoaded', () = {
     กำหนดรายชื่อสมาชิกกลุ่ม KNX ในอาเรย์ด้านล่างนี้ได้เลยครับ
    const members = [
        { name Tyrant Knx, fbUrl httpsfacebook.com, img ..KNX.png },
        { name Frequent Knx, fbUrl httpsfacebook.com, img ..KNX.png },
        { name Try Knx, fbUrl httpsfacebook.com, img ..KNX.png },
        { name Muzah Knx, fbUrl httpsfacebook.com, img ..KNX.png },
        { name Blackdog Knx, fbUrl httpsfacebook.com, img ..KNX.png },
        { name Quint Knx, fbUrl httpsfacebook.com, img ..KNX.png },
        { name Smash Knx, fbUrl httpsfacebook.com, img ..KNX.png },
        { name Mint Knx, fbUrl httpsfacebook.com, img ..KNX.png },
        { name Fourjayz Knx, fbUrl httpsfacebook.com, img ..KNX.png }
    ];

    let filteredMembers = [...members];
    const itemsPerPage = 9; 
    let currentPage = 1;

    const memberList = document.getElementById('memberList');
    const searchInput = document.getElementById('searchInput');
    const prevButton = document.getElementById('prevButton');
    const nextButton = document.getElementById('nextButton');
    const pageInfo = document.getElementById('pageInfo');

    function renderMembers() {
        memberList.innerHTML = '';
        
        const startIndex = (currentPage - 1)  itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageItems = filteredMembers.slice(startIndex, endIndex);

        if (pageItems.length === 0) {
            memberList.innerHTML = `p class=no-resultsไม่พบข้อมูลสมาชิกp`;
            updatePaginationControls(0);
            return;
        }

        pageItems.forEach(member = {
            const card = document.createElement('div');
            card.classList.add('member-card-item', 'ui-element');

            card.innerHTML = `
                div class=avatar-container
                    img src=${member.img} alt=${member.name} onerror=this.src='httpsplacehold.co150x150222ffftext=KNX'
                div
                div class=member-name${member.name}div
                a href=${member.fbUrl} target=_blank class=fb-link aria-label=Facebook
                    svg viewBox=0 0 24 24
                        path d=M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A9.999 9.999 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Zpath
                    svg
                a
            `;
            memberList.appendChild(card);
        });

        const totalPages = Math.ceil(filteredMembers.length  itemsPerPage);
        updatePaginationControls(totalPages);
    }

    function updatePaginationControls(totalPages) {
        pageInfo.textContent = `หน้า ${totalPages === 0  0  currentPage}  ${totalPages}`;
        prevButton.disabled = currentPage = 1;
        nextButton.disabled = currentPage = totalPages  totalPages === 0;
    }

    searchInput.addEventListener('input', (e) = {
        const query = e.target.value.toLowerCase().trim();
        filteredMembers = members.filter(member = 
            member.name.toLowerCase().includes(query)
        );
        currentPage = 1; 
        renderMembers();
    });

    prevButton.addEventListener('click', () = {
        if (currentPage  1) {
            currentPage--;
            renderMembers();
        }
    });

    nextButton.addEventListener('click', () = {
        const totalPages = Math.ceil(filteredMembers.length  itemsPerPage);
        if (currentPage  totalPages) {
            currentPage++;
            renderMembers();
        }
    });

    const audio = document.getElementById('background-music');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const volumeSlider = document.getElementById('volume-slider');

    const playIcon = 'svg viewBox=0 0 24 24path d=M8,5.14V19.14L19,12.14L8,5.14Zpathsvg';
    const pauseIcon = 'svg viewBox=0 0 24 24path d=M14,19H18V5H14M6,19H10V5H6V19Zpathsvg';

    audio.volume = 0.5;
    volumeSlider.value = 0.5;
    playPauseBtn.innerHTML = playIcon;

    playPauseBtn.addEventListener('click', () = {
        if (audio.paused) {
            audio.play();
            playPauseBtn.innerHTML = pauseIcon;
        } else {
            audio.pause();
            playPauseBtn.innerHTML = playIcon;
        }
    });

    volumeSlider.addEventListener('input', (e) = {
        audio.volume = e.target.value;
    });

    const handleAutoplay = async () = {
        try {
            await audio.play();
            playPauseBtn.innerHTML = pauseIcon;
        } catch {
            const startPlayOnUserAction = () = {
                audio.play();
                playPauseBtn.innerHTML = pauseIcon;
                document.removeEventListener('click', startPlayOnUserAction);
            };
            document.addEventListener('click', startPlayOnUserAction);
        }
    };
    handleAutoplay();

    renderMembers();
});