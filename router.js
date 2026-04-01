const routes = {
    '/': { 
        title: 'Home', 
        html: '<h2>홈 페이지</h2><p>React Router를 사용하지 않고, Single Page Application 만들어보기</p>' 
    },
    '/index.html': { 
        title: 'Home', 
        html: '<h2>홈 페이지</h2><p>React Router를 사용하지 않고, Single Page Application 만들어보기</p>' 
    },
    '/about': { 
        title: 'About', 
        html: '<h2>소개</h2><p>이것은 라이브러리 없이 만든 순수 JS SPA입니다.</p>' 
    },
    '/projects': { 
        title: 'Projects', 
        html: '<h2>프로젝트</h2><p>현재 TypeScript와 React를 공부하며 성장 중입니다!</p>' 
    },
    '/404': { 
        title: '404 Not Found', 
        html: '<h2>길을 잃으셨나요?</h2><p>존재하지 않는 페이지입니다.</p>' 
    }
};
const app = document.getElementById('app');

const render = (path) => {
    const route = routes[path] || routes['/404'];
    app.innerHTML = route.html;
    document.title = route.title;
};

const navigateTo = (url) => {
    window.history.pushState(null, null, url);
    render(url);
};


window.addEventListener('click', (e) => {
    if (e.target.matches('.nav-link')) {
        e.preventDefault();  
        navigateTo(e.target.getAttribute('href'));
    }
});

window.onpopstate = () => {
    render(window.location.pathname);
};

render(window.location.pathname);