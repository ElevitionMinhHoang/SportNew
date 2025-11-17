document.addEventListener('DOMContentLoaded', () => {
    const featuredPostContainer = document.getElementById('featured-post');
    const blogPostsContainer = document.getElementById('blog-posts');
    const popularPostsContainer = document.getElementById('popular-posts');

    // Tải bài đăng trên blog từ tệp JSON
    fetch('data/blog.json')
        .then(response => response.json())
        .then(posts => {
            displayFeaturedPost(posts[0]);
            displayBlogPosts(posts.slice(1));
            displayPopularPosts(posts);
        })
        .catch(error => console.error('Lỗi khi tải bài đăng trên blog:', error));

    function displayFeaturedPost(post) {
        if (!post) return;
        featuredPostContainer.innerHTML = `
            <div class="bg-cover bg-center flex flex-col justify-end overflow-hidden @[480px]:rounded-xl min-h-80 md:min-h-96 my-4" style='background-image: linear-gradient(0deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 40%), url("${post.image}");'>
                <div class="flex flex-col p-6 md:p-8 gap-2">
                    <span class="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold w-fit">${post.category}</span>
                    <p class="text-white tracking-light text-2xl md:text-4xl font-bold leading-tight">${post.title}</p>
                    <p class="text-gray-200 max-w-2xl">${post.excerpt}</p>
                </div>
            </div>
        `;
    }

    function displayBlogPosts(posts) {
        blogPostsContainer.innerHTML = '';
        posts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'flex flex-col gap-3 rounded-xl bg-white dark:bg-[#1A2C21] p-3 transition-transform hover:scale-105 duration-300 shadow-sm dark:shadow-none';
            postElement.innerHTML = `
                <div class="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" style='background-image: url("${post.image}");'></div>
                <div class="flex flex-col gap-2 p-2">
                    <p class="text-primary text-xs font-bold">${post.category}</p>
                    <p class="text-gray-900 dark:text-white text-lg font-bold leading-tight">${post.title}</p>
                    <p class="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">${post.excerpt}</p>
                    <a class="text-primary text-sm font-bold mt-2 hover:underline" href="#">Đọc thêm →</a>
                </div>
            `;
            blogPostsContainer.appendChild(postElement);
        });
    }

    function displayPopularPosts(posts) {
        popularPostsContainer.innerHTML = '';
        posts.slice(0, 3).forEach(post => {
            const postElement = document.createElement('li');
            postElement.className = 'flex items-center gap-4';
            postElement.innerHTML = `
                <div class="w-16 h-16 bg-cover bg-center rounded-lg flex-shrink-0" style='background-image: url("${post.image}");'></div>
                <div>
                    <a class="font-medium text-sm text-gray-800 dark:text-gray-200 hover:text-primary dark:hover:text-primary leading-tight" href="#">${post.title}</a>
                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">${post.date}</p>
                </div>
            `;
            popularPostsContainer.appendChild(postElement);
        });
    }
});
