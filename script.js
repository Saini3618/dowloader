document.getElementById("language-selector").addEventListener("change", function() {
    let selectedLang = this.value;

    // Change text for all elements with class "text"
    document.querySelectorAll(".text").forEach(element => {
        element.innerText = element.getAttribute(`data-${selectedLang}`);
    });

    // Change text for all navigation links
    document.querySelectorAll(".nav-text").forEach(element => {
        element.innerText = element.getAttribute(`data-${selectedLang}`);
    });

    // Change placeholder text for input box
    let inputField = document.getElementById("input-placeholder");
    inputField.placeholder = selectedLang === "hi" ? "यहां टेरेबॉक्स लिंक पेस्ट करें" : "Paste the Terabox link here";
});


// 🚀 Function to handle Terabox link download
document.querySelector(".download-btn").addEventListener("click", async () => {
    const inputField = document.querySelector(".input-field");
    const url = inputField.value.trim();

    if (!url) {
        alert("Please enter a valid Terabox link!");
        return;
    }

    try {
        // Simulating fetching download link (replace this with your backend logic)
        const downloadUrl = await getTeraboxDownloadLink(url);

        if (downloadUrl) {
            // Automatically download the video or file
            const link = document.createElement("a");
            link.href = downloadUrl;
            link.download = "terabox_file.mp4";  // You can dynamically set the file name
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            alert("Download started!");
        } else {
            alert("Failed to get the download link.");
        }
    } catch (error) {
        console.error("Error downloading file:", error);
        alert("An error occurred. Please try again.");
    }
});


// 🔥 Mock function to simulate download link generation (replace this with your backend logic)
async function getTeraboxDownloadLink(url) {
    // Replace this with your backend API call to get the real download link
    console.log(`Fetching download link for: ${url}`);

    // Simulate a backend response
    return new Promise((resolve) => {
        setTimeout(() => {
            // Example Terabox direct download link (replace with actual link)
            resolve("https://example.com/download/video.mp4"); 
        }, 1500); 
    });
}
