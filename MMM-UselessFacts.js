Module.register("MMM-UselessFacts", {
    defaults: {
        updateInterval: 900000, // 15 minutes
        fadeSpeed: 4000,
        language: "en" // Default, Change in Config
    },

    start: function() {
        this.fact = "";
        this.scheduleUpdate();
    },

    getDom: function() {
        var wrapper = document.createElement("div");
        wrapper.className = "useless-fact";
        wrapper.innerHTML = this.fact;
        return wrapper;
    },

    scheduleUpdate: function() {
        var self = this;
        setInterval(function() {
            self.updateFact();
        }, this.config.updateInterval);
        this.updateFact();
    },

    updateFact: function() {
        var self = this;
        // Define both API endpoints
        var apis = [
            {
                url: `https://uselessfacts.jsph.pl/random.json?language=${this.config.language}`,
                name: "uselessfacts.jsph.pl",
                extractFact: function(data) {
                    return data.text;
                }
            },
            {
                url: "https://useless.dotenv.dev/api/random",
                name: "useless.dotenv.dev",
                extractFact: function(data) {
                    // Handle different possible response formats
                    if (data.text) return data.text;
                    if (data.fact) return data.fact;
                    if (typeof data === 'string') return data;
                    // If it's an array, get the first item
                    if (Array.isArray(data) && data.length > 0) {
                        var item = data[0];
                        return item.text || item.fact || item;
                    }
                    return JSON.stringify(data);
                }
            }
        ];
        
        // Randomly select an API
        var selectedApi = apis[Math.floor(Math.random() * apis.length)];
        console.log(`[MMM-UselessFacts] Fetching fact from: ${selectedApi.name}`);
        
        // Function to fetch from a specific API
        var fetchFromApi = function(api, isFallback) {
            if (isFallback) {
                console.log(`[MMM-UselessFacts] Attempting fallback to: ${api.name}`);
            }
            return fetch(api.url)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    var fact = api.extractFact(data);
                    if (fact) {
                        self.fact = fact;
                        self.updateDom(self.config.fadeSpeed);
                        console.log(`[MMM-UselessFacts] Successfully fetched fact from: ${api.name}`);
                    } else {
                        throw new Error("Could not extract fact from response");
                    }
                })
                .catch(error => {
                    console.error(`[MMM-UselessFacts] Error fetching from ${api.name}:`, error);
                    throw error;
                });
        };
        
        // Try the selected API first, then fallback to the other if it fails
        fetchFromApi(selectedApi, false)
            .catch(function() {
                // Find the other API for fallback
                var fallbackApi = apis.find(function(api) {
                    return api.name !== selectedApi.name;
                });
                if (fallbackApi) {
                    return fetchFromApi(fallbackApi, true);
                }
            })
            .catch(function(error) {
                console.error("[MMM-UselessFacts] All API attempts failed:", error);
                self.fact = "Unable to fetch fact at this time.";
                self.updateDom(self.config.fadeSpeed);
            });
    }
});
