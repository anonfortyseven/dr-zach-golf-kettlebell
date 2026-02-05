// Dr. Zach Golf Kettlebell - Interactive Features

// Exercise data
const exerciseData = {
    swing: {
        name: "Kettlebell Swing",
        category: "Power",
        description: "The kettlebell swing is the foundation of all kettlebell training and the most golf-specific movement you can do with a weight.",
        setup: [
            "Stand with feet slightly wider than shoulder-width",
            "Kettlebell placed about a foot in front of you",
            "Hinge at the hips, keeping spine neutral",
            "Grip the kettlebell with both hands, arms straight"
        ],
        execution: [
            "Hike the kettlebell back between your legs like a football snap",
            "Drive your hips forward explosively",
            "Let the kettlebell float to chest height - don't pull with arms",
            "Control the descent back between legs",
            "Repeat for prescribed reps"
        ],
        golfBenefit: "The hip hinge and explosive hip extension directly mirrors the power generation in your golf swing. Building power here adds yards to every club in your bag.",
        sets: "3-5 sets",
        reps: "10-20 reps",
        rest: "60-90 seconds"
    },
    goblet: {
        name: "Goblet Squat",
        category: "Power",
        description: "The goblet squat builds leg strength while teaching proper hip mechanics that translate directly to maintaining posture through your golf swing.",
        setup: [
            "Hold kettlebell at chest height with both hands on the horns",
            "Stand with feet shoulder-width apart, toes slightly out",
            "Keep elbows tucked close to body",
            "Engage core before descending"
        ],
        execution: [
            "Push hips back and bend knees simultaneously",
            "Lower until thighs are parallel or below",
            "Keep chest up and back flat throughout",
            "Drive through full foot to stand",
            "Squeeze glutes at the top"
        ],
        golfBenefit: "Builds the leg drive and hip stability needed to maintain your posture through impact. Stronger legs mean more ground force and more distance.",
        sets: "3-4 sets",
        reps: "8-12 reps",
        rest: "90 seconds"
    },
    getup: {
        name: "Turkish Get-Up",
        category: "Stability",
        description: "The ultimate full-body movement. The Turkish Get-Up builds shoulder stability, core strength, and body awareness that prevents injury and improves consistency.",
        setup: [
            "Lie on back with kettlebell pressed overhead in right hand",
            "Right knee bent, foot flat on floor",
            "Left arm extended at 45 degrees from body",
            "Eyes on the kettlebell throughout the movement"
        ],
        execution: [
            "Roll to left elbow, then to left hand",
            "Bridge hips up, sweep left leg under to kneeling",
            "Lift torso to tall kneeling position",
            "Stand up while keeping kettlebell overhead",
            "Reverse the movement to return to floor"
        ],
        golfBenefit: "Builds the shoulder stability to prevent injury and the core control needed for a consistent swing plane. This one exercise addresses almost every muscle used in golf.",
        sets: "2-3 sets",
        reps: "1-3 per side",
        rest: "Rest as needed between reps"
    },
    rotpress: {
        name: "Rotational Press",
        category: "Power",
        description: "This exercise mimics the rotational pattern of the golf swing while building pressing strength. It teaches your body to generate power from the ground up.",
        setup: [
            "Hold kettlebell in rack position at shoulder",
            "Feet shoulder-width apart",
            "Core engaged, standing tall",
            "Non-pressing arm extended for balance"
        ],
        execution: [
            "Rotate hips and torso away from the kettlebell",
            "Explosively rotate back while pressing overhead",
            "Follow the kettlebell with your eyes",
            "Control the return to rack position",
            "Complete all reps on one side before switching"
        ],
        golfBenefit: "Directly trains the rotational power pattern used in your golf swing. Develops the coordination between hip rotation and upper body power that creates effortless distance.",
        sets: "3 sets",
        reps: "6-8 per side",
        rest: "60 seconds"
    },
    sldl: {
        name: "Single-Leg Deadlift",
        category: "Stability",
        description: "The single-leg deadlift builds balance, hamstring strength, and hip stability - all crucial for maintaining your spine angle through the backswing.",
        setup: [
            "Hold kettlebell in one hand or both hands",
            "Stand on one leg with slight knee bend",
            "Find a focal point for balance",
            "Core engaged, shoulders back"
        ],
        execution: [
            "Hinge at the hip, extending free leg behind you",
            "Lower until torso is parallel to ground",
            "Keep hips square - don't let them open",
            "Drive through standing foot to return to start",
            "Maintain balance throughout"
        ],
        golfBenefit: "Builds the balance and posterior chain strength needed to maintain spine angle and resist early extension. Crucial for consistent ball striking.",
        sets: "3 sets",
        reps: "8-10 per side",
        rest: "60 seconds"
    },
    windmill: {
        name: "Windmill",
        category: "Mobility",
        description: "The windmill opens up your hips and thoracic spine while building stability. It creates the separation between upper and lower body that generates power.",
        setup: [
            "Press kettlebell overhead with right hand",
            "Turn feet 45 degrees to the left",
            "Keep arm locked out, eyes on kettlebell",
            "Slight bend in front knee"
        ],
        execution: [
            "Push right hip out to the side",
            "Slide left hand down inside of left leg",
            "Keep kettlebell stacked directly over shoulder",
            "Go as low as mobility allows with good form",
            "Reverse to standing"
        ],
        golfBenefit: "Develops the hip mobility and thoracic rotation needed for a full shoulder turn. Better mobility means you can create more coil without straining your lower back.",
        sets: "2-3 sets",
        reps: "5-8 per side",
        rest: "As needed"
    },
    halo: {
        name: "Halo",
        category: "Mobility",
        description: "The halo is a perfect warm-up movement that mobilizes the shoulders and thoracic spine while engaging the core. Great before every round or workout.",
        setup: [
            "Hold kettlebell by the horns, bottom facing up",
            "Keep it close to your head",
            "Stand tall with feet hip-width apart",
            "Engage core throughout"
        ],
        execution: [
            "Circle the kettlebell around your head",
            "Keep it as close to your head as possible",
            "Rotate shoulders while keeping hips still",
            "Complete circles in both directions",
            "Move slowly and controlled"
        ],
        golfBenefit: "Warms up the shoulders and thoracic spine before activity. Creates better mobility for a fuller backswing and follow-through. Use this before every round.",
        sets: "2-3 sets",
        reps: "8-10 each direction",
        rest: "None - flow between directions"
    },
    cleanpress: {
        name: "Clean & Press",
        category: "Power",
        description: "The clean and press is a total-body power exercise that teaches your body to transfer force from the ground through your entire kinetic chain.",
        setup: [
            "Kettlebell on floor between feet",
            "Hinge at hips, grip with one hand",
            "Thumb pointing back between legs",
            "Core braced, back flat"
        ],
        execution: [
            "Clean the kettlebell to rack position explosively",
            "Keep elbow tight to body as it comes up",
            "Press overhead using hip drive to initiate",
            "Lower to rack, then back to floor",
            "Complete all reps before switching sides"
        ],
        golfBenefit: "Builds total-body power and teaches efficient energy transfer from ground to hands. This is the same kinetic chain used to generate clubhead speed.",
        sets: "3-4 sets",
        reps: "5-8 per side",
        rest: "90 seconds"
    }
};

// Filter functionality
document.addEventListener('DOMContentLoaded', function() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const exerciseCards = document.querySelectorAll('.exercise-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;

            exerciseCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 10);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 200);
                }
            });
        });
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Nav background on scroll
    const nav = document.querySelector('.nav');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            nav.style.boxShadow = 'none';
        }
    });
});

// Modal functions
function openExercise(exerciseId) {
    const exercise = exerciseData[exerciseId];
    if (!exercise) return;

    const modal = document.getElementById('exerciseModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <span class="exercise-category" style="display: inline-block; margin-bottom: 0.5rem;">${exercise.category}</span>
        <h2>${exercise.name}</h2>
        <p>${exercise.description}</p>
        
        <h3>Setup</h3>
        <ul>
            ${exercise.setup.map(item => `<li>${item}</li>`).join('')}
        </ul>
        
        <h3>Execution</h3>
        <ul>
            ${exercise.execution.map(item => `<li>${item}</li>`).join('')}
        </ul>
        
        <h3>Programming</h3>
        <p><strong>Sets:</strong> ${exercise.sets}<br>
        <strong>Reps:</strong> ${exercise.reps}<br>
        <strong>Rest:</strong> ${exercise.rest}</p>
        
        <div class="golf-benefit">
            <h4>⛳ How This Helps Your Golf Game</h4>
            <p>${exercise.golfBenefit}</p>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('exerciseModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on background click
document.getElementById('exerciseModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Close modal on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});
