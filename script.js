// تفاصيل الآثار مع الصور
const monumentsData = {
    "salah-aldeen": {
        title: "قلعة صلاح الدين الأيوبي",
        image: "علاء الدين 2.jpg",
        details: `
            <h3>مقدمة</h3>
            <p>تُعد قلعة الجبل، المعروفة أيضًا باسم قلعة صلاح الدين الأيوبي، واحدة من أعظم وأهم الآثار الإسلامية في مصر والعالم الإسلامي. تقع القلعة على هضبة صخرية في منطقة المقطم بالقاهرة، وتُعد شاهدًا حيًا على عصور تاريخية متعددة.</p>
            
            <h3>تاريخ البناء</h3>
            <p>بدأ بناء القلعة في عهد صلاح الدين الأيوبي سنة 1176م بهدف حماية القاهرة من الحملات الصليبية وتوحيد تحصينات القاهرة والفسطاط في نظام دفاعي واحد.</p>
            
            <h3>المعالم الرئيسية</h3>
            <ul>
                <li>مسجد محمد علي (مسجد المرمر)</li>
                <li>مسجد الناصر محمد بن قلاوون</li>
                <li>بئر يوسف</li>
                <li>الأسوار والأبراج الدفاعية</li>
                <li>القصور والدواوين</li>
            </ul>
            
            <h3>الأهمية التاريخية</h3>
            <p>كانت القلعة مقرًا للحكم في مصر لأكثر من 700 عام، حيث حكم منها السلاطين الأيوبيون والمماليك والولاة العثمانيون.</p>
        `
    },
    "kameliya": {
        title: "المدرسة الكاملية",
        image: "المدرسه الكامليه 2.jpg",
        details: `
            <h3>مقدمة</h3>
            <p>تُعدّ المدرسة الكاملية واحدة من أبرز المدارس الأيوبية في مصر، وقد أُنشئت في عصر الدولة الأيوبية على يد الملك الكامل محمد بن العادل، أحد أشهر سلاطين الأيوبيين، وذلك في أوائل القرن السابع الهجري.</p>
            
            <h3>الدور العلمي</h3>
            <p>أنشئت المدرسة الكاملية أساسًا لتدريس الفقه الشافعي، لكنها لم تقتصر على ذلك فقط، بل كانت تُدرّس أيضًا علوم الحديث والتفسير واللغة العربية.</p>
            
            <h3>التخطيط المعماري</h3>
            <p>تميّزت المدرسة الكاملية بالطراز المعماري الأيوبي البسيط والمتين، حيث اعتمدت على صحن (فناء) داخلي وإيوانات مخصصة للدراسة وغرف لإقامة الطلاب ومسجد للصلاة وإلقاء الدروس.</p>
            
            <h3>القيمة التاريخية</h3>
            <p>تُمثل المدرسة الكاملية شاهدًا مهمًا على تطور نظام التعليم في مصر الإسلامية، كما تعكس سياسة الدولة الأيوبية في دعم العلم والعلماء.</p>
        `
    },
    "shafie": {
        title: "قبة الإمام الشافعي",
        image: "قبه الامام الشافعي.jpg",
        details: `
            <h3>مقدمة</h3>
            <p>تُعدّ قبة الإمام الشافعي واحدة من أعظم وأشهر الآثار الإسلامية في مصر، وتقع في منطقة القرافة الصغرى بالقاهرة. وهي تضم ضريح الإمام محمد بن إدريس الشافعي، مؤسس المذهب الشافعي.</p>
            
            <h3>تاريخ البناء</h3>
            <p>أُنشئت القبة في العصر الأيوبي بأمر من الملك الكامل محمد بن العادل عام 608هـ / 1211م، وذلك تكريمًا للإمام الشافعي وإجلالًا لمكانته العلمية والدينية.</p>
            
            <h3>الطراز المعماري</h3>
            <p>تُعد قبة الإمام الشافعي من أكبر القباب الخشبية في مصر، وتمتاز بروعة تصميمها ودقة صناعتها، حيث تقوم على رقبة مثمنة الشكل وتعلوها قبة ضخمة مكسوّة بالرصاص.</p>
            
            <h3>الأهمية الدينية</h3>
            <p>تمثل قبة الإمام الشافعي رمزًا لاحترام العلماء في الحضارة الإسلامية، كما تعكس اهتمام الدولة الأيوبية بنشر المذهب الشافعي في مصر.</p>
        `
    },
    "najm-school": {
        title: "مدرسة نجم الدين أيوب",
        image: "صوره مدرسه نجم الدين ايوب.jpg",
        details: `
            <h3>مقدمة</h3>
            <p>تُعدّ مدرسة نجم الدين أيوب واحدة من أبرز المدارس الأيوبية في مصر، وتُعتبر نموذجًا هامًا للعمارة التعليمية في العصر الأيوبي، الذي اهتم بالعلم والدين على حد سواء.</p>
            
            <h3>التأسيس</h3>
            <p>تأسست المدرسة على يد نجم الدين أيوب، أحد أفراد الأسرة الأيوبية، وكان ذلك في القرن السادس الهجري / الثاني عشر الميلادي.</p>
            
            <h3>الدور العلمي</h3>
            <p>درّست المدرسة علومًا متعددة، أبرزها الفقه الشافعي وعلوم الحديث والتفسير واللغة العربية والنحو.</p>
            
            <h3>الطراز المعماري</h3>
            <p>تميزت مدرسة نجم الدين أيوب بالأسلوب الأيوبي البسيط والمتين، حيث شملت صحن داخلي واسع وإيوانات للدراسة وغرف لإقامة الطلاب ومسجد للصلاة.</p>
        `
    },
    "najm-tomb": {
        title: "ضريح نجم الدين أيوب",
        image: "ضريج نجم الدين.jpg",
        details: `
            <h3>مقدمة</h3>
            <p>يُعدّ ضريح نجم الدين أيوب أحد المعالم التاريخية البارزة في مصر، ويُمثل شاهداً على العصر الأيوبي ودوره في توثيق مكانة الأسرة الأيوبية والحفاظ على إرثها.</p>
            
            <h3>التاريخ</h3>
            <p>تم بناء الضريح خلال العصر الأيوبي، أي في القرن السادس الهجري / الثاني عشر الميلادي، ضمن اهتمام الأسرة الأيوبية بإنشاء المنشآت التعليمية والدينية.</p>
            
            <h3>الطراز المعماري</h3>
            <p>يمثل الضريح مثالاً للعمارة الأيوبية المتميزة ببساطتها وقوة تصميمها، ويحتوي على قبة مهيبة ونقوش هندسية ونباتية دقيقة.</p>
            
            <h3>الأهمية التاريخية</h3>
            <p>يُعد الضريح شاهدًا على احترام الأسرة الأيوبية للعلماء والقادة، ويعكس دورهم في نشر العلم والدين في مصر.</p>
        `
    },
    "shajar-dur": {
        title: "ضريح شجر الدر",
        image: "شجر الدر.jpg",
        details: `
            <h3>مقدمة</h3>
            <p>يُعدّ ضريح شجر الدر من المعالم التاريخية المهمة في مصر، ويُخلّد ذكرى إحدى أشهر الشخصيات النسائية في العصر الأيوبي والمملوكي.</p>
            
            <h3>شخصية شجر الدر</h3>
            <p>كانت شجر الدر زوجة السلطان الأيوبي العادل وأم السلطان الصالح نجم الدين أيوب، ولعبت دورًا بارزًا في السياسة المصرية بعد وفاة زوجها.</p>
            
            <h3>تاريخ البناء</h3>
            <p>بُني ضريح شجر الدر في العصر المملوكي، بعد وفاتها، تكريمًا لها ولتاريخها الاستثنائي في مصر.</p>
            
            <h3>الطراز المعماري</h3>
            <p>يمثل الضريح نموذجًا للعمارة الإسلامية في العصر المملوكي، مع لمسات من الطراز الأيوبي، ويتميز بقبة مهيبة وزخارف هندسية ونباتية دقيقة.</p>
            
            <h3>الأهمية التاريخية</h3>
            <p>يُعد الضريح شاهدًا على دور النساء المؤثرات في التاريخ الإسلامي، وعلى تقدير الدولة لأفراد الأسرة الحاكمة.</p>
        `
    }
};

// تهيئة الموقع
document.addEventListener('DOMContentLoaded', function() {
    // عناصر DOM
    const moreInfoBtns = document.querySelectorAll('.more-info-btn');
    const modal = document.getElementById('detailsModal');
    const closeModal = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalDetails = document.getElementById('modalDetails');
    const searchInput = document.getElementById('searchInput');
    
    // فتح نافذة التفاصيل
    moreInfoBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const monumentId = this.getAttribute('data-monument');
            const monument = monumentsData[monumentId];
            
            if (monument) {
                modalTitle.textContent = monument.title;
                modalImage.src = monument.image;
                modalImage.alt = monument.title;
                modalDetails.innerHTML = monument.details;
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
                
                // إضافة تأثير للصورة
                modalImage.style.opacity = '0';
                setTimeout(() => {
                    modalImage.style.opacity = '1';
                    modalImage.style.transition = 'opacity 0.5s ease';
                }, 100);
            }
        });
    });
    
    // إغلاق نافذة التفاصيل
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // إغلاق النافذة عند النقر خارجها
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // وظيفة البحث
    function performSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        
        if (searchTerm === '') {
            document.querySelectorAll('.monument-card').forEach(card => {
                card.style.display = 'block';
            });
            return;
        }
        
        let hasResults = false;
        document.querySelectorAll('.monument-card').forEach(card => {
            const title = card.querySelector('.monument-name').textContent.toLowerCase();
            const description = card.querySelector('.monument-description').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.animation = 'highlight 0.5s ease';
                hasResults = true;
            } else {
                card.style.display = 'none';
            }
        });
        
        // إضافة تأثير للبحث
        if (searchTerm.length > 0) {
            searchInput.style.borderColor = '#2ecc71';
        } else {
            searchInput.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        }
    }
    
    // إضافة CSS animation للبحث
    const style = document.createElement('style');
    style.textContent = `
        @keyframes highlight {
            0% { background-color: transparent; }
            50% { background-color: rgba(46, 204, 113, 0.1); }
            100% { background-color: transparent; }
        }
    `;
    document.head.appendChild(style);
    
    // إضافة event listeners للبحث
    searchInput.addEventListener('input', performSearch);
    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            performSearch();
        }
    });
    
    // إغلاق النافذة بالزر ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // تأثيرات للصور
    document.querySelectorAll('.monument-image').forEach(imageContainer => {
        const img = imageContainer.querySelector('img');
        
        imageContainer.addEventListener('mouseenter', function() {
            img.style.transform = 'scale(1.1)';
        });
        
        imageContainer.addEventListener('mouseleave', function() {
            img.style.transform = 'scale(1)';
        });
    });
    
    // تأثيرات لأزرار التواصل
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // تحسين تجربة المستخدم للبحث
    searchInput.addEventListener('focus', function() {
        this.parentElement.style.boxShadow = '0 0 0 3px rgba(52, 152, 219, 0.3)';
    });
    
    searchInput.addEventListener('blur', function() {
        this.parentElement.style.boxShadow = 'none';
    });
});