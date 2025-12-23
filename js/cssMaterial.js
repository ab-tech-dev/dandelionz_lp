// FAQ Toggle Functionality
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const item = question.parentElement;
                item.classList.toggle('active');
            });
        });

        // Category Filtering
        document.querySelectorAll('.category-btn').forEach(button => {
            button.addEventListener('click', () => {
                // Update active button
                document.querySelectorAll('.category-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                button.classList.add('active');
                
                const category = button.getAttribute('data-category');
                
                // Show/hide categories based on selection
                document.querySelectorAll('.faq-category').forEach(cat => {
                    if (category === 'all' || cat.id === category) {
                        cat.style.display = 'block';
                        // Show all items within this category
                        cat.querySelectorAll('.faq-item').forEach(item => {
                            item.style.display = 'block';
                        });
                    } else {
                        cat.style.display = 'none';
                    }
                });
                
                // Check if any results are visible
                checkVisibleResults();
            });
        });

        // Search Functionality
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            // If search is empty, show all items based on current category filter
            if (searchTerm === '') {
                const activeCategory = document.querySelector('.category-btn.active').getAttribute('data-category');
                document.querySelectorAll('.faq-category').forEach(cat => {
                    if (activeCategory === 'all' || cat.id === activeCategory) {
                        cat.style.display = 'block';
                        cat.querySelectorAll('.faq-item').forEach(item => {
                            item.style.display = 'block';
                        });
                    } else {
                        cat.style.display = 'none';
                    }
                });
                document.getElementById('noResults').style.display = 'none';
                return;
            }
            
            let hasResults = false;
            
            // Search through all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                const question = item.querySelector('.faq-question').textContent.toLowerCase();
                const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
                
                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    item.style.display = 'block';
                    hasResults = true;
                    
                    // Ensure parent category is visible
                    item.closest('.faq-category').style.display = 'block';
                    
                    // Highlight search term
                    highlightText(item, searchTerm);
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Show/hide categories based on whether they have visible items
            document.querySelectorAll('.faq-category').forEach(cat => {
                const visibleItems = cat.querySelectorAll('.faq-item[style="display: block"]').length;
                if (visibleItems > 0) {
                    cat.style.display = 'block';
                } else {
                    cat.style.display = 'none';
                }
            });
            
            // Show no results message if needed
            if (!hasResults) {
                document.getElementById('noResults').style.display = 'block';
            } else {
                document.getElementById('noResults').style.display = 'none';
            }
        });

        // Function to check visible results
        function checkVisibleResults() {
            const visibleCategories = document.querySelectorAll('.faq-category[style="display: block"]');
            let hasVisibleItems = false;
            
            visibleCategories.forEach(cat => {
                const visibleItems = cat.querySelectorAll('.faq-item[style="display: block"]').length;
                if (visibleItems > 0) {
                    hasVisibleItems = true;
                }
            });
            
            // Show no results message if no items are visible
            if (!hasVisibleItems && document.querySelectorAll('.faq-item[style="display: block"]').length === 0) {
                document.getElementById('noResults').style.display = 'block';
            } else {
                document.getElementById('noResults').style.display = 'none';
            }
        }

        // Function to highlight search terms
        function highlightText(element, searchTerm) {
            const question = element.querySelector('.faq-question');
            const answer = element.querySelector('.faq-answer');
            
            // Remove existing highlights
            question.innerHTML = question.textContent;
            answer.innerHTML = answer.textContent;
            
            // Highlight in question
            if (question.textContent.toLowerCase().includes(searchTerm)) {
                const regex = new RegExp(`(${searchTerm})`, 'gi');
                question.innerHTML = question.textContent.replace(regex, '<span style="background-color: #ffeb3b; padding: 2px 4px; border-radius: 3px;">$1</span>');
            }
            
            // Highlight in answer
            if (answer.textContent.toLowerCase().includes(searchTerm)) {
                const regex = new RegExp(`(${searchTerm})`, 'gi');
                answer.innerHTML = answer.textContent.replace(regex, '<span style="background-color: #ffeb3b; padding: 2px 4px; border-radius: 3px;">$1</span>');
            }
        }

        // Mobile Menu Toggle
        document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
            const nav = document.querySelector('nav ul');
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
            
            if (nav.style.display === 'flex') {
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.top = '100%';
                nav.style.left = '0';
                nav.style.right = '0';
                nav.style.backgroundColor = 'white';
                nav.style.padding = '20px';
                nav.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
                
                const navItems = nav.querySelectorAll('li');
                navItems.forEach(item => {
                    item.style.margin = '10px 0';
                });
            }
        });

        // Adjust mobile menu on window resize
        window.addEventListener('resize', function() {
            const nav = document.querySelector('nav ul');
            if (window.innerWidth > 768) {
                nav.style.display = '';
            }
        });
    
      // Cart functionality
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      const cartIcon = document.getElementById("cart-icon");
      const cartCount = document.getElementById("cart-count");
      const cartModal = document.getElementById("cart-modal");
      const cartOverlay = document.getElementById("cart-overlay");
      const closeCart = document.getElementById("close-cart");
      const cartItems = document.getElementById("cart-items");
      const cartTotalPrice = document.getElementById("cart-total-price");
      const clearCartBtn = document.getElementById("clear-cart");
      const checkoutBtn = document.getElementById("checkout-btn");
      const addToCartButtons = document.querySelectorAll(".add-to-cart");

      // Update cart count
      function updateCartCount() {
        const totalItems = cart.reduce(
          (total, item) => total + item.quantity,
          0
        );
        cartCount.textContent = totalItems;
      }

      // Update cart display
      function updateCartDisplay() {
        cartItems.innerHTML = "";

        if (cart.length === 0) {
          cartItems.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-cart"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
          cartTotalPrice.textContent = "$0.00";
          return;
        }

        let total = 0;

        cart.forEach((item) => {
          const itemTotal = item.price * item.quantity;
          total += itemTotal;

          const cartItem = document.createElement("div");
          cartItem.className = "cart-item";
          cartItem.innerHTML = `
                    <div class="cart-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(
                          2
                        )}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn minus" data-id="${
                              item.id
                            }">-</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${
                              item.id
                            }">+</button>
                            <button class="remove-item" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
          cartItems.appendChild(cartItem);
        });

        cartTotalPrice.textContent = `$${total.toFixed(2)}`;

        // Add event listeners to quantity buttons
        document.querySelectorAll(".quantity-btn.minus").forEach((btn) => {
          btn.addEventListener("click", decreaseQuantity);
        });

        document.querySelectorAll(".quantity-btn.plus").forEach((btn) => {
          btn.addEventListener("click", increaseQuantity);
        });

        document.querySelectorAll(".remove-item").forEach((btn) => {
          btn.addEventListener("click", removeItem);
        });
      }

      // Add to cart
      function addToCart(event) {
        const button = event.target;
        const id = button.getAttribute("data-id");
        const name = button.getAttribute("data-name");
        const price = parseFloat(button.getAttribute("data-price"));
        const image = button.getAttribute("data-image");

        // Check if item already in cart
        const existingItem = cart.find((item) => item.id === id);

        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({
            id,
            name,
            price,
            image,
            quantity: 1,
          });
        }

        // Update cart in localStorage
        localStorage.setItem("cart", JSON.stringify(cart));

        // Update UI
        updateCartCount();
        updateCartDisplay();

        // Show cart modal
        cartModal.classList.add("active");
        cartOverlay.classList.add("active");

        // Button feedback
        button.textContent = "Added!";
        button.style.backgroundColor = "var(--success)";

        setTimeout(() => {
          button.textContent = "Add to Cart";
          button.style.backgroundColor = "";
        }, 2000);
      }

      // Decrease quantity
      function decreaseQuantity(event) {
        const id = event.target.getAttribute("data-id");
        const item = cart.find((item) => item.id === id);

        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          cart = cart.filter((item) => item.id !== id);
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
      }

      // Increase quantity
      function increaseQuantity(event) {
        const id = event.target.getAttribute("data-id");
        const item = cart.find((item) => item.id === id);

        item.quantity += 1;

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
      }

      // Remove item
      function removeItem(event) {
        const id = event.currentTarget.getAttribute("data-id");
        cart = cart.filter((item) => item.id !== id);

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
      }

      // Clear cart
      function clearCart() {
        cart = [];
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
      }

      // Checkout
      function checkout() {
        if (cart.length === 0) {
          alert("Your cart is empty!");
          return;
        }

        alert("Thank you for your purchase! Your order has been placed.");
        clearCart();
        closeCartModal();
      }

      // Open cart modal
      function openCartModal() {
        cartModal.classList.add("active");
        cartOverlay.classList.add("active");
      }

      // Close cart modal
      function closeCartModal() {
        cartModal.classList.remove("active");
        cartOverlay.classList.remove("active");
      }

      // Event listeners
      cartIcon.addEventListener("click", openCartModal);
      closeCart.addEventListener("click", closeCartModal);
      cartOverlay.addEventListener("click", closeCartModal);
      clearCartBtn.addEventListener("click", clearCart);
      checkoutBtn.addEventListener("click", checkout);

      addToCartButtons.forEach((button) => {
        button.addEventListener("click", addToCart);
      });

      // Initialize cart
      updateCartCount();
      updateCartDisplay();

      // Mobile menu toggle
      document
        .getElementById("mobile-menu-toggle")
        .addEventListener("click", function () {
          document.getElementById("main-nav").classList.toggle("active");
        });

      // Filter buttons functionality
      const filterButtons = document.querySelectorAll(".filter-btn");

      filterButtons.forEach((button) => {
        button.addEventListener("click", function () {
          // Remove active class from all buttons
          filterButtons.forEach((btn) => btn.classList.remove("active"));
          // Add active class to clicked button
          this.classList.add("active");
        });
      });

      // Enhanced Carousel functionality
      const carouselSlides = document.querySelector(".carousel-slides");
      const carouselDots = document.querySelectorAll(".carousel-dot");
      const prevButton = document.querySelector(".carousel-prev");
      const nextButton = document.querySelector(".carousel-next");
      const progressBar = document.querySelector(".carousel-progress-bar");
      const allSlides = document.querySelectorAll(".carousel-slide");

      let currentSlide = 0;
      const totalSlides = 3;
      let autoSlideInterval;
      let progressInterval;

      // Function to update carousel position
      function updateCarousel() {
        carouselSlides.style.transform = `translateX(-${currentSlide * 100}%)`;

        // Update active dot
        carouselDots.forEach((dot, index) => {
          if (index === currentSlide) {
            dot.classList.add("active");
          } else {
            dot.classList.remove("active");
          }
        });

        // Update active slide for animations
        allSlides.forEach((slide, index) => {
          if (index === currentSlide) {
            slide.classList.add("active");
          } else {
            slide.classList.remove("active");
          }
        });

        // Reset progress bar
        resetProgressBar();
      }

      // Next slide function
      function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
      }

      // Previous slide function
      function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
      }

      // Reset and start progress bar
      function resetProgressBar() {
        progressBar.style.width = "0%";
        clearInterval(progressInterval);

        progressInterval = setInterval(() => {
          const currentWidth = parseFloat(progressBar.style.width) || 0;
          if (currentWidth >= 100) {
            nextSlide();
          } else {
            progressBar.style.width = currentWidth + 0.5 + "%";
          }
        }, 50);
      }

      // Event listeners for navigation
      nextButton.addEventListener("click", nextSlide);
      prevButton.addEventListener("click", prevSlide);

      // Event listeners for dots
      carouselDots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
          currentSlide = index;
          updateCarousel();
        });
      });

      // Auto-advance carousel every 5 seconds
      function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
      }

      // Pause auto-slide on hover
      const carousel = document.querySelector(".carousel");
      carousel.addEventListener("mouseenter", () => {
        clearInterval(autoSlideInterval);
        clearInterval(progressInterval);
      });

      carousel.addEventListener("mouseleave", () => {
        startAutoSlide();
        resetProgressBar();
      });

      // Initialize carousel
      updateCarousel();
      startAutoSlide();

      // Time and Date Functionality
      function updateTimeAndDate() {
        const now = new Date();

        // Format time
        const timeOptions = {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        };
        const currentTime = now.toLocaleTimeString("en-US", timeOptions);

        // Format date
        const dateOptions = {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        };
        const currentDate = now.toLocaleDateString("en-US", dateOptions);

        // Update DOM
        document.getElementById("currentTime").textContent = currentTime;
        document.getElementById("currentDate").textContent = currentDate;
      }

      // Update time immediately and then every second
      updateTimeAndDate();
      setInterval(updateTimeAndDate, 1000);
    