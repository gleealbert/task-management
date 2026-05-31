

const sidebar = document.getElementById("sidebar");

function openSidebar(){

    sidebar.classList.remove('hidden');
}

const dropdownButton = document.getElementById('dropdownButton');
const dropdownMenu = document.getElementById('dropdownMenu');

if (dropdownButton && dropdownMenu) {
  // Toggle dropdown visibility when clicking the button
  dropdownButton.addEventListener('click', (event) => {
    event.stopPropagation(); 
    dropdownMenu.classList.toggle('hidden');
  });

  // Close the dropdown automatically if the user clicks anywhere else
  document.addEventListener('click', (event) => {
    if (!dropdownMenu.contains(event.target) && !dropdownButton.contains(event.target)) {
      dropdownMenu.classList.add('hidden');
    }
  });
}