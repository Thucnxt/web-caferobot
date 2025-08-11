// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Menu category switching
document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        
        // Update active tab
        document.querySelectorAll('.menu-tab').forEach(t => {
            t.classList.remove('active', 'bg-blue-600', 'text-white');
            t.classList.add('text-gray-600', 'hover:text-blue-600');
        });
        
        this.classList.add('active', 'bg-blue-600', 'text-white');
        this.classList.remove('text-gray-600', 'hover:text-blue-600');
        
        // Show/hide menu categories
        document.querySelectorAll('.menu-category').forEach(cat => {
            cat.classList.add('hidden');
            cat.classList.remove('active');
        });
        
        document.querySelector(`.menu-category[data-category="${category}"]`).classList.remove('hidden');
        document.querySelector(`.menu-category[data-category="${category}"]`).classList.add('active');
    });
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        mobileMenu.classList.add('hidden');
    });
});

// Contact form
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const date = this.querySelector('input[type="date"]').value;
    const time = this.querySelector('input[type="time"]').value;
    const service = this.querySelector('select').value;
    
    if (!name || !email || !date || !time) {
        alert('🤖 Robot yêu cầu điền đầy đủ thông tin!');
        return;
    }
    
    alert(`🤖 Cảm ơn ${name}! Robot AI đã nhận được yêu cầu đặt bàn dịch vụ "${service}" vào ${time} ngày ${date}. Robot sẽ liên hệ qua ${email} để xác nhận.`);
    this.reset();
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 100) {
        navbar.classList.add('bg-white/95', 'backdrop-blur-sm');
    } else {
        navbar.classList.remove('bg-white/95', 'backdrop-blur-sm');
    }
});

// Login System
const loginModal = document.getElementById('login-modal');
const loginBtn = document.getElementById('login-btn');
const closeModal = document.getElementById('close-modal');
const userMenu = document.getElementById('user-menu');
const userAvatar = document.getElementById('user-avatar');
const dropdownMenu = document.getElementById('dropdown-menu');
const logoutBtn = document.getElementById('logout-btn');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// Check if user is already logged in
let currentUser = localStorage.getItem('robocafe_user');
if (currentUser) {
    currentUser = JSON.parse(currentUser);
    showUserMenu(currentUser);
}

// Show login modal
loginBtn.addEventListener('click', () => {
    loginModal.classList.remove('hidden');
});

// Close modal
closeModal.addEventListener('click', () => {
    loginModal.classList.add('hidden');
});

// Close modal when clicking outside
loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.add('hidden');
    }
});

// Tab switching
document.querySelectorAll('.login-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        const tabType = this.getAttribute('data-tab');
        
        // Update active tab
        document.querySelectorAll('.login-tab').forEach(t => {
            t.classList.remove('active', 'bg-white', 'text-blue-600');
            t.classList.add('text-gray-600');
        });
        
        this.classList.add('active', 'bg-white', 'text-blue-600');
        this.classList.remove('text-gray-600');
        
        // Show/hide forms
        if (tabType === 'login') {
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
        } else {
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        }
    });
});

// Login form submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    if (!username || !password) {
        alert('🤖 Robot yêu cầu nhập đầy đủ thông tin đăng nhập!');
        return;
    }

    // Simulate login (in real app, this would be an API call)
    const user = {
        name: username.includes('@') ? username.split('@')[0] : username,
        email: username.includes('@') ? username : username + '@robocafe.vn',
        loginTime: new Date().toISOString()
    };

    localStorage.setItem('robocafe_user', JSON.stringify(user));
    showUserMenu(user);
    loginModal.classList.add('hidden');
    
    alert(`🤖 Chào mừng ${user.name} đến với RoboCafe! Hệ thống AI đã nhận diện bạn thành công.`);
});

// Register form submission
registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const fullname = document.getElementById('register-fullname').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm').value;
    const agreeTerms = document.getElementById('agree-terms').checked;
    
    if (!fullname || !email || !password || !confirmPassword) {
        alert('🤖 Robot yêu cầu điền đầy đủ thông tin!');
        return;
    }

    if (password !== confirmPassword) {
        alert('🤖 Mật khẩu xác nhận không khớp!');
        return;
    }

    if (!agreeTerms) {
        alert('🤖 Vui lòng đồng ý với điều khoản sử dụng!');
        return;
    }

    // Simulate registration
    const user = {
        name: fullname,
        email: email,
        avatar: 'ảnh/avatar-user1.jpg', // hoặc lấy từ upload/file/URL
        loginTime: new Date().toISOString()
    };

    localStorage.setItem('robocafe_user', JSON.stringify(user));
    showUserMenu(user);
    loginModal.classList.add('hidden');
    
    alert(`🤖 Chào mừng ${user.name}! Tài khoản AI đã được tạo thành công. Hệ thống robot đã ghi nhận thông tin của bạn.`);
});

// Khi đăng nhập thành công, nếu có avatar:
function showUserMenu(user) {
    loginBtn.classList.add('hidden');
    userMenu.classList.remove('hidden');
    document.getElementById('user-name').textContent = user.name;
    // Nếu user có avatar thì đổi ảnh, không thì dùng mặc định
    document.getElementById('user-avatar-img').src = user.avatar || 'ảnh/default-avatar.png';
    currentUser = user;
}

// Hide user menu
function hideUserMenu() {
    loginBtn.classList.remove('hidden');
    userMenu.classList.add('hidden');
    dropdownMenu.classList.add('hidden');
    currentUser = null;
}

// Toggle dropdown menu
userAvatar.addEventListener('click', () => {
    dropdownMenu.classList.toggle('hidden');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!userMenu.contains(e.target)) {
        dropdownMenu.classList.add('hidden');
    }
});

// Logout
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('robocafe_user');
    hideUserMenu();
    alert('🤖 Đã đăng xuất khỏi hệ thống AI. Hẹn gặp lại bạn!');
});

// Update order buttons to require login
document.querySelectorAll('button').forEach(btn => {
    if (btn.textContent.trim() === 'Đặt Robot') {
        btn.addEventListener('click', function(e) {
            if (!currentUser) {
                e.stopPropagation();
                alert('🤖 Vui lòng đăng nhập để sử dụng dịch vụ robot!');
                loginModal.classList.remove('hidden');
                return;
            }
            
            const card = this.closest('.card-hover');
            const itemName = card.querySelector('h3').textContent;
            const price = card.querySelector('.text-blue-600').textContent;
            
            this.textContent = 'Robot Đã Nhận!';
            this.classList.remove('bg-blue-600', 'hover:bg-blue-700');
            this.classList.add('bg-green-600');
            
            setTimeout(() => {
                this.textContent = 'Đặt Robot';
                this.classList.remove('bg-green-600');
                this.classList.add('bg-blue-600', 'hover:bg-blue-700');
            }, 2000);
            
            alert(`🤖 Xin chào ${currentUser.name}! Robot đã nhận đơn hàng "${itemName}" (${price})! Robot barista sẽ chuẩn bị ngay lập tức.`);
        });
    }
});

// Add robot sound effects (simulated)
document.querySelectorAll('.robot-glow').forEach(robot => {
    robot.addEventListener('mouseenter', () => {
        // Simulate robot beep sound
        console.log('🤖 *BEEP BEEP*');
    });
});

// Hàm gọi khi đăng nhập thành công
function onLoginSuccess(userInfo) {
    // userInfo.avatar là đường dẫn ảnh đại diện
    document.getElementById('user-avatar-img').src = userInfo.avatar || 'ảnh/default-avatar.png';
    document.getElementById('user-name').textContent = userInfo.name || 'User';
    // ...các xử lý khác...
}

// Ví dụ sử dụng (giả lập đăng nhập thành công):
// onLoginSuccess({ name: "Nguyễn Văn A", avatar: "ảnh/avatar-user1.jpg" });