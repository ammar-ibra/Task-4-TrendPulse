const database = {
    p1: {
    id: "p1", //most important value in each object
    author: { name: "Mira", email: "mira@trendpulse.dev", verified: true },
    content: "Meet @sara at the hub #js #async",
    engagement: { likes: 12, shares: 2, comments: 4 },
    createdAt: "2026-04-01T09:00:00.000Z"
    },
    p2: {
    id: "p2", //most important value in each object
    author: { name: "Rami", email: "invalid-email", verified: false },
    content: "Checkout #node tutorials",
    engagement: { likes: 3 },
    createdAt: "2026-04-02T11:30:00.000Z"
    }
};

function describePostForUi(post) {
    
    // فكيك author.name، دمج بالنشر { meta: { channel: "web" } }، أعد { title, authorName, keysCount }
    const mergePost = {...post , meta : {channel : "web"}}; /*
    const { name: personName, address: { city } } = person;
    console.log(personName, city); // "Alice Paris"
    5 من المحاضرة
    */
    const {author :{name : authorName} } = post; // Destructuring

    Object
    .entries(mergePost)
    .forEach(([key, value]) => {
    console.log(`${key} -> ${value}`); 
    });
    const keysCount = Object
    .keys(mergePost)
    .length;

    return{
        title : mergePost.id,
        authorName : authorName,
        keysCount :  keysCount
    };

}

const post = {
    id: "p1",
    author: { name: "Mira", email: "mira@trendpulse.dev", verified: true },
    content: "hi"
};
console.log(describePostForUi(post))

  // الشكل المتوقع
  // { title: "p1", authorName: "Mira", keysCount: <عدد المفاتيح القابلة للعد على الكائن المدمج> }

  //الطلب الثاني:

    function getEngagementTotals(post) {
  // أعد { likes, shares, comments } كأرقام، 0 إن غابت
    return{
        likes : post.engagement ?.likes ?? 0,

        shares : post.engagement ?.shares?? 0,

        comments: post.engagement ?.comments?? 0
    }
}
const x = { engagement: { likes: 5, shares: 1 } };
const y = { engagement: { likes: 2 } };
//الطباعة
console.log(getEngagementTotals(x));
console.log(getEngagementTotals(y));

// getEngagementTotals(x) => { likes: 5, shares: 1, comments: 0 }
// getEngagementTotals(y) => { likes: 2, shares: 0, comments: 0 }

//الطلب الثالث:

function fetchPostById(id) {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        const post = database[id];
        if (post) {
            resolve({...post}) ;// Success
        }
        else{
            reject(`"NOT_FOUND"`);// Failure
        }
    }, 30);
    });
}

async function demoFetch() {
    try {
    const post = await fetchPostById("p999");
    console.log(post);
    }
    catch (e) {
        console.log("Error:" , e);
        
    } finally {
    console.log("DONE")// سجّل "done" دائمًا
    }
}
    demoFetch();

  // المتوقع: await fetchPostById("p999") يرفض → يعمل catch؛ ولا يزال finally يعمل


    //الطلب الرابع:

    const emailOk = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
    const hashTag = /#[\w؀-ۿ]+/g;
    const mention = /@[\w]+/g;

function analyzePostText(post) {//هون لاقيت صعوبة 
  // emailValid من post.author.email؛ tags وmentions من post.content
    const emailValid = emailOk.test(post.author?.email ?? "");
    const tags = post.content?.match(hashTag) || [];
    const mentions = post.content?.match(mention) || [];

    return {
        emailValid,
        tags,
        mentions
    };

}
console.log("Analysis Results:");
console.log("Post P1 Analysis:", analyzePostText(database.p1));
console.log("Post P2 Analysis:", analyzePostText(database.p2));
// المتوقع: في بيانات العينة p1 بريد صالح؛ p2 غير صالح؛ استخراج الهاشتاغ والإشارات من المحتوى

//الطلب الخامس:

// Call stack => output
console.log("1");
// Call stack add it to => Web APIs then => execute the callback in Task Queue => output
setTimeout(() => {
    console.log("2");
}, 0) 
// Call stack add it to => Web APIs then => execute the callback in Microtask Queue => output
Promise.resolve()
.then(() => {
    console.log("3");
})
// Call stack => output
console.log("4");

//الطلب السادس:
function formatIsoDateOnly(iso) {
    const d = new Date(iso);
    const year = d.getFullYear();//برجع السنة
    const month = String(d.getMonth() + 1).padStart(2, "0");//برجع الشهر
    const day = String(d.getDate()).padStart(2, "0");//برجع اليوم

return `${year}-${month}-${day}`;
}


function startRefreshDemo(onTick) {
    let n = 0;
    const id = setInterval(() => {
    n++;
    onTick(n);
    if (n >= 3){ clearInterval(id);
    console.log("\n Task 4: Date");
    console.log(formatIsoDateOnly(new Date()));
    }
    }, 200);

}
startRefreshDemo((count) => {
    console.log("Tick:", count);
});
  // مثال: formatIsoDateOnly("2026-04-04T10:00:00.000Z") => "2026-04-04"
    

  //الطلب السابع:
  async function runTrendPulsePhase2() {
    const ids = ["p1", "p2"]; // مصفوفة المعرفات الثابتة
    let summary = {
        loaded: 0,
        validEmails: 0,
        invalidAuthorId: null,
        datesFormatted: []
    };

    for (const id of ids) {
        try {
            const post = await fetchPostById(id); // تنفيذ واحد تلو الآخر
            summary.loaded++;

            const analysis = analyzePostText(post); // استخدام مساعد regex
            
            // التحقق من البريد وتحديد أول معرف فاشل
            if (analysis.emailValid) {
                summary.validEmails++;
            } else if (summary.invalidAuthorId === null) {
                summary.invalidAuthorId = id;
            }

            // تنسيق التاريخ وإضافته للمصفوفة
            summary.datesFormatted.push(formatIsoDateOnly(post.createdAt));
            
        } catch (e) {
            console.log(`Error loading ${id}:`, e);
        }
    }
    return summary;
}
runTrendPulsePhase2().then(summary => {
    console.log("Summary Result:", summary);
});