// База данных питомцев
const pets = {
    "Katrine": {
        img: "img/pets-katrine.png",
        breed: "Cat - Chartreuse",
        description: "Katrine is a sweet 2 months old cat that is patiently waiting to find a new forever home. This girl really enjoys being able to go outside to run and play, but won't hesitate to play up a storm in the house if she has all of her favorite toys.",
        age: "2 months",
        inoculations: ["none"],
        diseases: ["none"],
        parasites: ["none"]
    },
    "Jennifer": {
        img: "img/pets-jennifer.png",
        breed: "Dog - Labrador",
        description: "Jennifer is a friendly and playful 2 months old Labrador. She is very social and loves spending time with people. This energetic girl is looking for a family that will take her for long walks and teach her new tricks in exchange for endless cuddles.",
        age: "2 months",
        inoculations: ["none"],
        diseases: ["none"],
        parasites: ["none"]
    },
    "Woody": {
        img: "img/pets-woody.png",
        breed: "Dog - Golden Retriever",
        description: "Woody is a handsome and calm Golden Retriever. He is extremely loyal and gentle, making him a perfect companion for a quiet family. Woody loves to fetch balls in the park and is always ready to take a nap by your feet after a long day.",
        age: "3 years",
        inoculations: ["adenovirus", "distemper"],
        diseases: ["none"],
        parasites: ["none"]
    },
    "Timmy": {
        img: "img/pets-timmy.png",
        breed: "Cat - British Shorthair",
        description: "Timmy is a curious and independent little kitten. He loves to explore every corner of the house and find the highest spots to watch the world. While he values his personal space, he will always come to you for a purr when he’s ready for some affection.",
        age: "4 months",
        inoculations: ["calicivirus"],
        diseases: ["none"],
        parasites: ["none"]
    },
    "Charly": {
        img: "img/pets-charly.png",
        breed: "Dog - Jack Russell Terrier",
        description: "Charly is a small dog with a big personality! He is incredibly active and loves to jump and run. Charly needs an owner who enjoys outdoor activities as much as he does. He is very brave and will always protect his new home with all his heart.",
        age: "1 year",
        inoculations: ["rabies"],
        diseases: ["none"],
        parasites: ["none"]
    },
    "Scarlett": {
        img: "img/pets-scarlet.png",
        breed: "Dog - Jack Russell Terrier",
        description: "Scarlett is a graceful and affectionate girl who loves to be the center of attention. She is very intelligent and learns new commands quickly. Scarlett is looking for a cozy home where she can get lots of belly rubs and feel safe and loved.",
        age: "6 months",
        inoculations: ["none"],
        diseases: ["none"],
        parasites: ["none"]
    }
};

function openPetModal(name) {
    const pet = pets[name]; // данные по имени
    if (!pet) return;


    document.getElementById('modalImg').src = pet.img;
    document.getElementById('modalName').innerText = name;
    document.getElementById('modalBreed').innerText = pet.breed;
    document.getElementById('modalDesc').innerText = pet.description;
    document.getElementById('modalAge').innerText = pet.age;
    document.getElementById('modalInoc').innerText = pet.inoculations;
    document.getElementById('modalDis').innerText = pet.diseases;
    document.getElementById('modalPar').innerText = pet.parasites;


    document.getElementById('petModal').style.display = "block";
}

function closeModal() {
    document.getElementById('petModal').style.display = "none";
}

// Закрытие при клике вне окна
window.onclick = function(event) {
    const modal = document.getElementById('petModal');
    if (event.target == modal) {
        closeModal();
    }
}
