document.addEventListener("DOMContentLoaded", function() {
    
    const runSimBtn = document.getElementById('runSimBtn');
    const boundingBox = document.getElementById('boundingBox');
    const statusBar = document.getElementById('statusBar');
    const signalAlert = document.getElementById('signalAlert');
    const crowdGroup = document.getElementById('crowd');

    if (runSimBtn && crowdGroup) {
        // نأخذ نسخة من الأشخاص الخمسة الموجودين داخل الحديقة
        const originalPeople = crowdGroup.innerHTML;

        runSimBtn.addEventListener('click', function() {
            // 1. بدء المحاكاة وإخفاء العناصر السابقة
            runSimBtn.disabled = true;
            runSimBtn.innerText = "جاري بدء المحاكاة... ⏳";
            statusBar.innerText = "الحالة: بدء فحص الكاميرا...";
            statusBar.style.color = "#eab308";
            if(boundingBox) boundingBox.style.display = "none";
            if(signalAlert) signalAlert.style.display = "none";

            // --- المرحلة الأولى: شخص واحد ---
            setTimeout(() => {
                runSimBtn.innerText = "المرحلة 1: شخص واحد...";
                statusBar.innerText = "الحالة: يوجد شخص واحد فقط. الوضع آمن.";
                statusBar.style.color = "#22c55e";
                crowdGroup.innerHTML = "<span class='person'>👤</span>"; // ترك شخص واحد
            }, 1000);

            // --- المرحلة الثانية: شخصين ---
            setTimeout(() => {
                runSimBtn.innerText = "المرحلة 2: شخصين...";
                statusBar.innerText = "الحالة: يوجد شخصين. جاري مراقبة الحركة...";
                statusBar.style.color = "#eab308";
                crowdGroup.innerHTML = "<span class='person'>👤</span><span class='person'>👤</span>"; // ترك شخصين
            }, 3000);

            // --- المرحلة الثالثة: عودة الـ 5 أشخاص ورصد التجمع ---
            setTimeout(() => {
                runSimBtn.innerText = "المرحلة 3: رصد تجمع! ⚠️";
                statusBar.innerText = "الحالة: ⚠️ تم رصد تجمع غير مصرح به!";
                statusBar.style.color = "#ef4444";
                crowdGroup.innerHTML = originalPeople; // إعادة الخمسة أشخاص الأصليين

                if(boundingBox) boundingBox.style.display = "block";

                // --- المرحلة الرابعة: إرسال الإشارة ---
                setTimeout(() => {
                    statusBar.innerText = "الحالة: ✔️ تم إرسال الإشارة لغرفة العمليات بنجاح.";
                    statusBar.style.color = "#22c55e";
                    if(signalAlert) signalAlert.style.display = "block";
                    
                    runSimBtn.disabled = false;
                    runSimBtn.innerText = "إعادة تشغيل المحاكاة 🔄";
                }, 2000);

            }, 5000);

        });
    }
});