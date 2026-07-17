var recipe1 = document.getElementById("recipes").innerHTML;

var recipe2 = ` <div class="container">

      <div class="row g-0 shadow-lg rounded-4 overflow-hidden">


        <div class="col-lg-5">

          <div class="recipe-image position-relative h-100">

            <img id="recipe-image" class="w-full h-full object-cover" src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&amp;w=800&amp;auto=format&amp;fit=crop" alt="Beef Tacos">
            <div class="rating-badge bg-white rounded-pill shadow-sm px-3 py-2 position-absolute">

              <svg class="svg-inline--fa fa-star" aria-hidden="true" focusable="false" data-prefix="fas"
                data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg="">
                <path fill="currentColor"
                  d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z">
                </path>
              </svg>

              <span class="fw-bold ms-1">4.6</span>

              <span class="text-secondary">(278 reviews)</span>

            </div>


            <div class="info-card bg-white rounded-4 shadow-lg position-absolute">

              <div class="row text-center">

                <div class="col-4">
                  <div class="time-icon">
                    <svg class="svg-inline--fa fa-clock" aria-hidden="true" focusable="false" data-prefix="fas"
                      data-icon="clock" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"
                      data-fa-i2svg="">
                      <path fill="currentColor"
                        d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z">
                      </path>
                    </svg>
                  </div>


                  <p class="text-secondary mb-1">Prep Time</p>

                  <h6 class="fw-bold">15 min</h6>

                </div>

                <div class="col-4">
                  <div class="fire-icon">
                    <svg class="svg-inline--fa fa-fire-burner" aria-hidden="true" focusable="false" data-prefix="fas"
                      data-icon="fire-burner" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"
                      data-fa-i2svg="">
                      <path fill="currentColor"
                        d="M293.5 3.8c19.7 17.8 38.2 37 55.5 57.7c7.9-9.9 16.8-20.7 26.5-29.5c5.6-5.1 14.4-5.1 20 0c24.7 22.7 45.6 52.7 60.4 81.1c14.5 28 24.2 58.8 24.2 79C480 280 408.7 352 320 352c-89.7 0-160-72.1-160-159.8c0-26.4 12.7-60.7 32.4-92.6c20-32.4 48.1-66.1 81.4-95.8c2.8-2.5 6.4-3.8 10-3.7c3.5 0 7 1.3 9.8 3.8zM370 273c30-21 38-63 20-96c-2-4-4-8-7-12l-36 42s-58-74-62-79c-30 37-45 58-45 82c0 49 36 78 81 78c18 0 34-5 49-15zM32 288c0-17.7 14.3-32 32-32H96c17.7 0 32 14.3 32 32s-14.3 32-32 32v64H544V320c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32v96c17.7 0 32 14.3 32 32v64c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32V416c0-17.7 14.3-32 32-32V288zM320 480a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm160-32a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM192 480a32 32 0 1 0 0-64 32 32 0 1 0 0 64z">
                      </path>
                    </svg>
                  </div>


                  <p class="text-secondary mb-1">Cook Time</p>

                  <h6 class="fw-bold">20 min</h6>

                </div>

                <div class="col-4">
                  <div class="people-icon">
                    <svg class="svg-inline--fa fa-users" aria-hidden="true" focusable="false" data-prefix="fas"
                      data-icon="users" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"
                      data-fa-i2svg="">
                      <path fill="currentColor"
                        d="M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192h42.7c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0H21.3C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7h42.7C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3H405.3zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352H378.7C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7H154.7c-14.7 0-26.7-11.9-26.7-26.7z">
                      </path>
                    </svg>
                  </div>


                  <p class="text-secondary mb-1">Servings</p>

                  <h6 class="fw-bold">4 People</h6>

                </div>

              </div>

            </div>

          </div>

        </div>


        <div class="col-lg-7">

          <div class="recipe-content p-5">


            <div class="d-flex justify-content-between align-items-start">

              <div>

                <span class="badge bg-success rounded-pill px-3 py-2">
                  Easy
                </span>

                <span class="badge bg-primary rounded-pill px-3 py-2 ms-2">
                  American
                </span>

                <h1 id="recipeTitle" class="fw-bold mt-4">
                  Beef Tacos
                </h1>

                <p class="text-secondary fs-5">
                  Flavorful Mexican tacos with seasoned ground beef
                </p>

              </div>

              <div>

                <button class="btn action-btn me-2">

                  <svg class="svg-inline--fa fa-bookmark" aria-hidden="true" focusable="false" data-prefix="fas"
                    data-icon="bookmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"
                    data-fa-i2svg="">
                    <path fill="currentColor"
                      d="M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z">
                    </path>
                  </svg>

                </button>

                <button class="btn action-btn">

                  <svg class="svg-inline--fa fa-share-nodes" aria-hidden="true" focusable="false" data-prefix="fas"
                    data-icon="share-nodes" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"
                    data-fa-i2svg="">
                    <path fill="currentColor"
                      d="M352 224c53 0 96-43 96-96s-43-96-96-96s-96 43-96 96c0 4 .2 8 .7 11.9l-94.1 47C145.4 170.2 121.9 160 96 160c-53 0-96 43-96 96s43 96 96 96c25.9 0 49.4-10.2 66.6-26.9l94.1 47c-.5 3.9-.7 7.8-.7 11.9c0 53 43 96 96 96s96-43 96-96s-43-96-96-96c-25.9 0-49.4 10.2-66.6 26.9l-94.1-47c.5-3.9 .7-7.8 .7-11.9s-.2-8-.7-11.9l94.1-47C302.6 213.8 326.1 224 352 224z">
                    </path>
                  </svg>

                </button>

              </div>

            </div>


            

            <ul class="nav nav-tabs mt-4">

              <li class="nav-item">
                <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#ingredients" type="button">

                  <i class="fa-solid fa-list me-2"></i>
                  Ingredients

                </button>
              </li>

              <li class="nav-item">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#instructions" type="button">

                  <i class="fa-solid fa-book-open me-2"></i>
                  Instructions

                </button>
              </li>

              <li class="nav-item">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nutrition" type="button">

                  <i class="fa-solid fa-chart-pie me-2"></i>
                  Nutrition

                </button>
              </li>

              <li class="nav-item">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tips" type="button">

                  <i class="fa-solid fa-lightbulb me-2"></i>
                  Chef's Tips

                </button>
              </li>

            </ul>

            <div class="tab-content mt-4">


              <div class="tab-pane fade show active" id="ingredients">

                <div class="ingredients-box">

                  <ul class="list-unstyled mb-0">

                    <li><span>1</span>500g ground beef</li>
                    <li><span>2</span>8 taco shells</li>
                    <li><span>3</span>1 onion, diced</li>
                    <li><span>4</span>2 tablespoons taco seasoning</li>
                    <li><span>5</span>Shredded lettuce</li>
                    <li><span>6</span>Diced tomatoes</li>
                    <li><span>7</span>Shredded cheddar cheese</li>
                    <li><span>8</span>Sour cream</li>
                    <li><span>9</span>Salsa</li>

                  </ul>

                </div>

              </div>


              <div class="tab-pane fade" id="instructions">

                <div class="Instructions-box">


                  <ol>

                    <li><span>1</span>Heat a large skillet over medium-high heat. Cook ground beef until browned.</li>
                    <li><span>2</span>Add diced onion and cook until softened, about 5 minutes.</li>
                    <li><span>3</span>Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes</li>
                    <li><span>4</span>Warm taco shells according to package directions.</li>
                    <li><span>5</span>Fill each shell with seasoned beef.</li>
                    <li><span>6</span>Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.</li>

                  </ol>

                </div>

              </div>


              <div class="tab-pane fade" id="nutrition">

                <div class="nutrition-box">

                  <div class="row mt-3">

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Calories</h6>
                        <h4>420 kcal</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Protein</h6>
                        <h4>26g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Carbohydrates</h6>
                        <h4>32g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Fat</h6>
                        <h4>20g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Fiber</h6>
                        <h4>4g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Sodium</h6>
                        <h4>780mg</h4>
                      </div>
                    </div>

                  </div>


                </div>

              </div>


              <div class="tab-pane fade" id="tips">

                <div class="tips-box">

                  <div class="tips-container mt-4">

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Drain excess fat from beef for healthier tacos</p>
                    </div>

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Warm shells in oven for better texture</p>
                    </div>

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Prepare all toppings before cooking beef</p>
                    </div>

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Use ground turkey for a lighter option</p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="d-flex justify-content-center my-4">
            <div class="w-75 border-top"></div>
            
          </div>


          <div class="d-flex justify-content-start mt-4 bg-white">

            <button onclick="changeRecipes()" class="btn try-recipe-btn">

              <svg class="svg-inline--fa fa-rotate" aria-hidden="true" focusable="false" data-prefix="fas"
                data-icon="rotate" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg="">
                <path fill="currentColor"
                  d="M142.9 142.9c62.2-62.2 162.7-62.5 225.3-1L327 183c-6.9 6.9-8.9 17.2-5.2 26.2s12.5 14.8 22.2 14.8H463.5c0 0 0 0 0 0H472c13.3 0 24-10.7 24-24V72c0-9.7-5.8-18.5-14.8-22.2s-19.3-1.7-26.2 5.2L413.4 96.6c-87.6-86.5-228.7-86.2-315.8 1C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5c7.7-21.8 20.2-42.3 37.8-59.8zM16 312v7.6 .7V440c0 9.7 5.8 18.5 14.8 22.2s19.3 1.7 26.2-5.2l41.6-41.6c87.6 86.5 228.7 86.2 315.8-1c24.4-24.4 42.1-53.1 52.9-83.7c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.2 62.2-162.7 62.5-225.3 1L185 329c6.9-6.9 8.9-17.2 5.2-26.2s-12.5-14.8-22.2-14.8H48.4h-.7H40c-13.3 0-24 10.7-24 24z">
                </path>
              </svg>

              <span>Try Another Recipe</span>

            </button>

          </div>

          </div>

          

        </div>

      </div>

    </div> `


var recipe3 = ` <div class="container">

      <div class="row g-0 shadow-lg rounded-4 overflow-hidden">


        <div class="col-lg-5">

          <div class="recipe-image position-relative h-100">

            <img id="recipe-image"
              <img id="recipe-image" class="w-full h-full object-cover" src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&amp;w=800&amp;auto=format&amp;fit=crop" alt="Mediterranean Quinoa Bowl">
              class="img-fluid w-100 h-100" alt="Greek Moussaka">


            <div class="rating-badge bg-white rounded-pill shadow-sm px-3 py-2 position-absolute">

              <svg class="svg-inline--fa fa-star" aria-hidden="true" focusable="false" data-prefix="fas"
                data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg="">
                <path fill="currentColor"
                  d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z">
                </path>
              </svg>

              <span class="fw-bold ms-1">4.5</span>

              <span class="text-secondary">(156 reviews)</span>

            </div>



            <div class="info-card bg-white rounded-4 shadow-lg position-absolute">

              <div class="row text-center">

                <div class="col-4">

                  <div class="time-icon">
                    <svg class="svg-inline--fa fa-clock" aria-hidden="true" focusable="false" data-prefix="fas"
                      data-icon="clock" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"
                      data-fa-i2svg="">
                      <path fill="currentColor"
                        d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z">
                      </path>
                    </svg>
                  </div>

                  <p class="text-secondary mb-1">Prep Time</p>

                  <h6 class="fw-bold">20 min

                </div>

                <div class="col-4">

                  <div class="fire-icon">
                    <svg class="svg-inline--fa fa-fire-burner" aria-hidden="true" focusable="false" data-prefix="fas"
                      data-icon="fire-burner" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"
                      data-fa-i2svg="">
                      <path fill="currentColor"
                        d="M293.5 3.8c19.7 17.8 38.2 37 55.5 57.7c7.9-9.9 16.8-20.7 26.5-29.5c5.6-5.1 14.4-5.1 20 0c24.7 22.7 45.6 52.7 60.4 81.1c14.5 28 24.2 58.8 24.2 79C480 280 408.7 352 320 352c-89.7 0-160-72.1-160-159.8c0-26.4 12.7-60.7 32.4-92.6c20-32.4 48.1-66.1 81.4-95.8c2.8-2.5 6.4-3.8 10-3.7c3.5 0 7 1.3 9.8 3.8zM370 273c30-21 38-63 20-96c-2-4-4-8-7-12l-36 42s-58-74-62-79c-30 37-45 58-45 82c0 49 36 78 81 78c18 0 34-5 49-15zM32 288c0-17.7 14.3-32 32-32H96c17.7 0 32 14.3 32 32s-14.3 32-32 32v64H544V320c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32v96c17.7 0 32 14.3 32 32v64c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32V416c0-17.7 14.3-32 32-32V288zM320 480a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm160-32a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM192 480a32 32 0 1 0 0-64 32 32 0 1 0 0 64z">
                      </path>
                    </svg>
                  </div>

                  <p class="text-secondary mb-1">Cook Time</p>

                  <h6 class="fw-bold">35 min</h6>

                </div>

                <div class="col-4">

                  <div class="people-icon">
                    <svg class="svg-inline--fa fa-users" aria-hidden="true" focusable="false" data-prefix="fas"
                      data-icon="users" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"
                      data-fa-i2svg="">
                      <path fill="currentColor"
                        d="M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192h42.7c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0H21.3C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7h42.7C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3H405.3zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352H378.7C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7H154.7c-14.7 0-26.7-11.9-26.7-26.7z">
                      </path>
                    </svg>
                  </div>

                  <p class="text-secondary mb-1">Servings</p>

                  <h6 class="fw-bold">2 people</h6>

                </div>

              </div>

            </div>

          </div>

        </div>


        <div class="col-lg-7">

          <div class="recipe-content p-5">


            <div class="d-flex justify-content-between align-items-start">

              <div>

                <span class="badge bg-success rounded-pill px-3 py-2">
                  Easy
                </span>

                <span class="badge bg-primary rounded-pill px-3 py-2 ms-2">
                  Mediterranean
                </span>

                <h1 id="recipeTitle" class="fw-bold mt-4">
                  Mediterranean Quinoa Bowl
                </h1>

                <p class="text-secondary fs-5">
                  Healthy bowl with quinoa, vegetables, and tahini dressing
                </p>

              </div>

              <div>

                <button class="btn action-btn me-2">

                  <svg class="svg-inline--fa fa-bookmark" aria-hidden="true" focusable="false" data-prefix="fas"
                    data-icon="bookmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"
                    data-fa-i2svg="">
                    <path fill="currentColor"
                      d="M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z">
                    </path>
                  </svg>

                </button>

                <button class="btn action-btn">

                  <svg class="svg-inline--fa fa-share-nodes" aria-hidden="true" focusable="false" data-prefix="fas"
                    data-icon="share-nodes" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"
                    data-fa-i2svg="">
                    <path fill="currentColor"
                      d="M352 224c53 0 96-43 96-96s-43-96-96-96s-96 43-96 96c0 4 .2 8 .7 11.9l-94.1 47C145.4 170.2 121.9 160 96 160c-53 0-96 43-96 96s43 96 96 96c25.9 0 49.4-10.2 66.6-26.9l94.1 47c-.5 3.9-.7 7.8-.7 11.9c0 53 43 96 96 96s96-43 96-96s-43-96-96-96c-25.9 0-49.4 10.2-66.6 26.9l-94.1-47c.5-3.9 .7-7.8 .7-11.9s-.2-8-.7-11.9l94.1-47C302.6 213.8 326.1 224 352 224z">
                    </path>
                  </svg>

                </button>

              </div>

            </div>

            <div class="alert recipe-alert d-flex align-items-start mt-4">

              <i class="fa-solid fa-triangle-exclamation fs-4 me-3"></i>

              <div>

                <h6 class="fw-bold mb-1">
                  Extended Preparation Time
                </h6>

                <small>
                  This recipe requires more than 45 minutes to prepare. Plan accordingly!
                </small>

              </div>

            </div>

            <ul class="nav nav-tabs mt-4">

              <li class="nav-item">
                <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#ingredients" type="button">

                  <i class="fa-solid fa-list me-2"></i>
                  Ingredients

                </button>
              </li>

              <li class="nav-item">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#instructions" type="button">

                  <i class="fa-solid fa-book-open me-2"></i>
                  Instructions

                </button>
              </li>

              <li class="nav-item">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nutrition" type="button">

                  <i class="fa-solid fa-chart-pie me-2"></i>
                  Nutrition

                </button>
              </li>

              <li class="nav-item">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tips" type="button">

                  <i class="fa-solid fa-lightbulb me-2"></i>
                  Chef's Tips

                </button>
              </li>

            </ul>

            <div class="tab-content mt-4">


              <div class="tab-pane fade show active" id="ingredients">

                <div class="ingredients-box">

                  <ul class="list-unstyled mb-0">

                    <li><span>1</span>1 cup quinoa</li>
                    <li><span>2</span>Cherry tomatoes, halved</li>
                    <li><span>3</span>Cucumber, diced</li>
                    <li><span>4</span>Red onion, sliced</li>
                    <li><span>5</span>Kalamata olives</li>
                    <li><span>6</span>Feta cheese, crumbled</li>
                    <li><span>7</span>Fresh parsley</li>
                    <li><span>8</span>Tahini dressing</li>
                    

                  </ul>

                </div>

              </div>


              <div class="tab-pane fade" id="instructions">

                <div class="Instructions-box">


                  <ol>

                    <li><span>1</span>While quinoa cooks, prepare all vegetables and set aside.</li>
                    <li><span>2</span>For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.</li>
                    <li><span>3</span>Fluff cooked quinoa with a fork and let cool slightly.</li>
                    <li><span>4</span>Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.</li>
                    <li><span>5</span>Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.</li>
                    

                  </ol>

                </div>

              </div>


              <div class="tab-pane fade" id="nutrition">

                <div class="nutrition-box">

                  <div class="row g-3 mt-3">

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Calories</h6>
                        <h4>480 kcal</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Protein</h6>
                        <h4>18g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Carbohydrates</h6>
                        <h4>58g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Fat</h6>
                        <h4>20g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Fiber</h6>
                        <h4>10g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Sodium</h6>
                        <h4>540mg</h4>
                      </div>
                    </div>

                  </div>


                </div>

              </div>


              <div class="tab-pane fade" id="tips">

                <div class="tips-box">

                  <div class="tips-container mt-4">

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Rinse quinoa well to remove bitter coating</p>
                    </div>

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Let quinoa cool before adding fresh ingredients</p>
                    </div>

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Make extra tahini dressing - it keeps well in the fridge</p>
                    </div>

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Add grilled chicken or chickpeas for extra protein</p>
                    </div>

                  </div>

                </div>

              </div>

            </div>
            
          <div class="d-flex justify-content-center my-4">
            <div class="w-75 border-top"></div>
          </div>


          <div class="d-flex justify-content-start mt-4">

            <button onclick="changeRecipes()" class="btn try-recipe-btn">

              <svg class="svg-inline--fa fa-rotate" aria-hidden="true" focusable="false" data-prefix="fas"
                data-icon="rotate" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg="">
                <path fill="currentColor"
                  d="M142.9 142.9c62.2-62.2 162.7-62.5 225.3-1L327 183c-6.9 6.9-8.9 17.2-5.2 26.2s12.5 14.8 22.2 14.8H463.5c0 0 0 0 0 0H472c13.3 0 24-10.7 24-24V72c0-9.7-5.8-18.5-14.8-22.2s-19.3-1.7-26.2 5.2L413.4 96.6c-87.6-86.5-228.7-86.2-315.8 1C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5c7.7-21.8 20.2-42.3 37.8-59.8zM16 312v7.6 .7V440c0 9.7 5.8 18.5 14.8 22.2s19.3 1.7 26.2-5.2l41.6-41.6c87.6 86.5 228.7 86.2 315.8-1c24.4-24.4 42.1-53.1 52.9-83.7c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.2 62.2-162.7 62.5-225.3 1L185 329c6.9-6.9 8.9-17.2 5.2-26.2s-12.5-14.8-22.2-14.8H48.4h-.7H40c-13.3 0-24 10.7-24 24z">
                </path>
              </svg>

              <span>Try Another Recipe</span>

            </button>

          </div>

          </div>



          


        </div>

      </div>

    </div>

  </section> `


var recipe4 = ` <div class="container">

      <div class="row g-0 shadow-lg rounded-4 overflow-hidden">


        <div class="col-lg-5">

          <div class="recipe-image position-relative h-100">

            <img id="recipe-image"
              <img id="recipe-image" class="w-full h-full object-cover" src="https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&amp;w=800&amp;auto=format&amp;fit=crop" alt="French Onion Soup">

            <div class="rating-badge bg-white rounded-pill shadow-sm px-3 py-2 position-absolute">

              <svg class="svg-inline--fa fa-star" aria-hidden="true" focusable="false" data-prefix="fas"
                data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg="">
                <path fill="currentColor"
                  d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z">
                </path>
              </svg>

              <span class="fw-bold ms-1">4.7</span>

              <span class="text-secondary">(267 reviews)</span>

            </div>


            <div class="info-card bg-white rounded-4 shadow-lg position-absolute">

              <div class="row text-center">

                <div class="col-4">
                  <div class="time-icon">
                    <svg class="svg-inline--fa fa-clock" aria-hidden="true" focusable="false" data-prefix="fas"
                      data-icon="clock" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"
                      data-fa-i2svg="">
                      <path fill="currentColor"
                        d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z">
                      </path>
                    </svg>
                  </div>


                  <p class="text-secondary mb-1">Prep Time</p>

                  <h6 class="fw-bold">15 min

                </div>

                <div class="col-4">
                  <div class="fire-icon">
                    <svg class="svg-inline--fa fa-fire-burner" aria-hidden="true" focusable="false" data-prefix="fas"
                      data-icon="fire-burner" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"
                      data-fa-i2svg="">
                      <path fill="currentColor"
                        d="M293.5 3.8c19.7 17.8 38.2 37 55.5 57.7c7.9-9.9 16.8-20.7 26.5-29.5c5.6-5.1 14.4-5.1 20 0c24.7 22.7 45.6 52.7 60.4 81.1c14.5 28 24.2 58.8 24.2 79C480 280 408.7 352 320 352c-89.7 0-160-72.1-160-159.8c0-26.4 12.7-60.7 32.4-92.6c20-32.4 48.1-66.1 81.4-95.8c2.8-2.5 6.4-3.8 10-3.7c3.5 0 7 1.3 9.8 3.8zM370 273c30-21 38-63 20-96c-2-4-4-8-7-12l-36 42s-58-74-62-79c-30 37-45 58-45 82c0 49 36 78 81 78c18 0 34-5 49-15zM32 288c0-17.7 14.3-32 32-32H96c17.7 0 32 14.3 32 32s-14.3 32-32 32v64H544V320c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32v96c17.7 0 32 14.3 32 32v64c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32V416c0-17.7 14.3-32 32-32V288zM320 480a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm160-32a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM192 480a32 32 0 1 0 0-64 32 32 0 1 0 0 64z">
                      </path>
                    </svg>
                  </div>


                  <p class="text-secondary mb-1">Cook Time</p>

                  <h6 class="fw-bold">60 min</h6>

                </div>

                <div class="col-4">
                  <div class="people-icon">
                    <svg class="svg-inline--fa fa-users" aria-hidden="true" focusable="false" data-prefix="fas"
                      data-icon="users" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"
                      data-fa-i2svg="">
                      <path fill="currentColor"
                        d="M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192h42.7c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0H21.3C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7h42.7C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3H405.3zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352H378.7C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7H154.7c-14.7 0-26.7-11.9-26.7-26.7z">
                      </path>
                    </svg>
                  </div>


                  <p class="text-secondary mb-1">Servings</p>

                  <h6 class="fw-bold">4 people</h6>

                </div>

              </div>

            </div>

          </div>

        </div>


        <div class="col-lg-7">

          <div class="recipe-content p-5">


            <div class="d-flex justify-content-between align-items-start">

              <div>

                <span class="badge bg-success rounded-pill px-3 py-2">
                  Intermediate
                </span>

                <span class="badge bg-primary rounded-pill px-3 py-2 ms-2">
                  Mediterranean
                </span>

                <h1 id="recipeTitle" class="fw-bold mt-4">
                  French Onion Soup
                </h1>

                <p class="text-secondary fs-5">
                  Rich beef broth with caramelized onions and melted cheese
                </p>

              </div>

              <div>

                <button class="btn action-btn me-2">

                  <svg class="svg-inline--fa fa-bookmark" aria-hidden="true" focusable="false" data-prefix="fas"
                    data-icon="bookmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"
                    data-fa-i2svg="">
                    <path fill="currentColor"
                      d="M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z">
                    </path>
                  </svg>

                </button>

                <button class="btn action-btn">

                  <svg class="svg-inline--fa fa-share-nodes" aria-hidden="true" focusable="false" data-prefix="fas"
                    data-icon="share-nodes" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"
                    data-fa-i2svg="">
                    <path fill="currentColor"
                      d="M352 224c53 0 96-43 96-96s-43-96-96-96s-96 43-96 96c0 4 .2 8 .7 11.9l-94.1 47C145.4 170.2 121.9 160 96 160c-53 0-96 43-96 96s43 96 96 96c25.9 0 49.4-10.2 66.6-26.9l94.1 47c-.5 3.9-.7 7.8-.7 11.9c0 53 43 96 96 96s96-43 96-96s-43-96-96-96c-25.9 0-49.4 10.2-66.6 26.9l-94.1-47c.5-3.9 .7-7.8 .7-11.9s-.2-8-.7-11.9l94.1-47C302.6 213.8 326.1 224 352 224z">
                    </path>
                  </svg>

                </button>

              </div>

            </div>


            <div class="alert recipe-alert d-flex align-items-start mt-4">

              <i class="fa-solid fa-triangle-exclamation fs-4 me-3"></i>

              <div>

                <h6 class="fw-bold mb-1">
                  Extended Preparation Time
                </h6>

                <small>
                  This recipe requires more than 45 minutes to prepare. Plan accordingly!
                </small>

              </div>

            </div>


            <ul class="nav nav-tabs mt-4">

              <li class="nav-item">
                <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#ingredients" type="button">

                  <i class="fa-solid fa-list me-2"></i>
                  Ingredients

                </button>
              </li>

              <li class="nav-item">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#instructions" type="button">

                  <i class="fa-solid fa-book-open me-2"></i>
                  Instructions

                </button>
              </li>

              <li class="nav-item">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nutrition" type="button">

                  <i class="fa-solid fa-chart-pie me-2"></i>
                  Nutrition

                </button>
              </li>

              <li class="nav-item">
                <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tips" type="button">

                  <i class="fa-solid fa-lightbulb me-2"></i>
                  Chef's Tips

                </button>
              </li>

            </ul>

            <div class="tab-content mt-4">


              <div class="tab-pane fade show active" id="ingredients">

                <div class="ingredients-box">

                  <ul class="list-unstyled mb-0">

                    <li><span>1</span>4 large onions, thinly sliced</li>
                    <li><span>2</span>4 tablespoons butter</li>
                    <li><span>3</span>1 liter beef broth</li>
                    <li><span>4</span>1/2 cup white wine</li>
                    <li><span>5</span>2 bay leaves</li>
                    <li><span>6</span>Fresh thyme</li>
                    <li><span>7</span>Baguette slices</li>
                    <li><span>8</span>200g Gruyère cheese, grated</li>
                    

                  </ul>

                </div>

              </div>


              <div class="tab-pane fade" id="instructions">

                <div class="Instructions-box">


                  <ol>

                    <li><span>1</span>Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.</li>
                    <li><span>2</span>Add white wine and deglaze the pot, scraping up brown bits.</li>
                    <li><span>3</span>Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.</li>
                    <li><span>4</span>Meanwhile, toast baguette slices until golden.</li>
                    <li><span>5</span>Ladle soup into oven-safe bowls. Top with toasted bread and cheese.</li>
                    <li><span>6</span>Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.</li>

                  </ol>

                </div>

              </div>


              <div class="tab-pane fade" id="nutrition">

                <div class="nutrition-box">

                  <div class="row mt-3">

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Calories</h6>
                        <h4>380 kcal</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Protein</h6>
                        <h4>18g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Carbohydrates</h6>
                        <h4>36g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Fat</h6>
                        <h4>18g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Fiber</h6>
                        <h4>4g</h4>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="nutrition-card">
                        <h6>Sodium</h6>
                        <h4>980mg</h4>
                      </div>
                    </div>

                  </div>


                </div>

              </div>


              <div class="tab-pane fade" id="tips">

                <div class="tips-box">

                  <div class="tips-container mt-4">

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Patience is key - don't rush the onion caramelization</p>
                    </div>

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Use good quality beef broth for best flavor</p>
                    </div>

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Gruyère can be substituted with Swiss cheese</p>
                    </div>

                    <div class="tip-card">
                      <i class="fa-solid fa-circle-check"></i>
                      <p>Watch carefully when broiling to avoid burning</p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="d-flex justify-content-center my-4">
            <div class="w-75 border-top"></div>
            
          </div>


          <div class="d-flex justify-content-start mt-4 bg-white">

            <button onclick="changeRecipes()" class="btn try-recipe-btn">

              <svg class="svg-inline--fa fa-rotate" aria-hidden="true" focusable="false" data-prefix="fas"
                data-icon="rotate" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg="">
                <path fill="currentColor"
                  d="M142.9 142.9c62.2-62.2 162.7-62.5 225.3-1L327 183c-6.9 6.9-8.9 17.2-5.2 26.2s12.5 14.8 22.2 14.8H463.5c0 0 0 0 0 0H472c13.3 0 24-10.7 24-24V72c0-9.7-5.8-18.5-14.8-22.2s-19.3-1.7-26.2 5.2L413.4 96.6c-87.6-86.5-228.7-86.2-315.8 1C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5c7.7-21.8 20.2-42.3 37.8-59.8zM16 312v7.6 .7V440c0 9.7 5.8 18.5 14.8 22.2s19.3 1.7 26.2-5.2l41.6-41.6c87.6 86.5 228.7 86.2 315.8-1c24.4-24.4 42.1-53.1 52.9-83.7c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.2 62.2-162.7 62.5-225.3 1L185 329c6.9-6.9 8.9-17.2 5.2-26.2s-12.5-14.8-22.2-14.8H48.4h-.7H40c-13.3 0-24 10.7-24 24z">
                </path>
              </svg>

              <span>Try Another Recipe</span>

            </button>

          </div>

          </div>

          

        </div>

      </div>

    </div> `


var recipes = [recipe1, recipe2, recipe3, recipe4];


function changeRecipes() {

    var random = Math.floor(Math.random() * recipes.length);

    document.getElementById("recipes").innerHTML = recipes[random];

}