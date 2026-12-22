// Loads portfolio details from student.json
function fillList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = '';
  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
}

fetch('student.json')
  .then(response => response.json())
  .then(data => {
    document.getElementById('name').textContent = data.name;
    document.getElementById('aboutText').textContent = data.about;
    document.getElementById('email').textContent = data.email;
    fillList('eduList', data.education);
    fillList('skillList', data.skills);
  })
  .catch(() => console.log('Could not load student.json; showing default content'));
