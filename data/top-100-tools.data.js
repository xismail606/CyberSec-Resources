// ===== Top 100 Cybersecurity Tools (from Top-100-Cybersecurity-Tools.md) =====
window.__cyberData = [
  {
    name: "OSINT",
    icon: "🔍",
    theme: "cat-osint",
    links: [
      {
        name: "Maltego",
        url: "https://www.maltego.com/",
        desc: "Visual OSINT and link-analysis platform for connecting people, domains, IPs, organizations and other entities.",
        difficulty: "beginner",
        tags: ["#1", "beginner", "osint", "graph", "intel"]
      },
      {
        name: "Shodan",
        url: "https://www.shodan.io/",
        desc: "Search engine for internet-connected devices and services, useful for external attack-surface discovery.",
        difficulty: "beginner",
        tags: ["#2", "beginner", "osint", "iot", "recon"]
      },
      {
        name: "theHarvester",
        url: "https://github.com/laramies/theHarvester",
        desc: "Collects public emails, hosts, IPs, names and subdomains from multiple sources.",
        difficulty: "beginner",
        tags: ["#3", "beginner", "osint", "recon", "subdomains"]
      },
      {
        name: "Recon-ng",
        url: "https://github.com/lanmaster53/recon-ng",
        desc: "Modular reconnaissance framework for automating OSINT collection and organizing results in workspaces.",
        difficulty: "intermediate",
        tags: ["#4", "intermediate", "osint", "recon", "framework"]
      },
      {
        name: "SpiderFoot",
        url: "https://spiderfoot.org/",
        desc: "Automated OSINT platform that correlates information from many sources around a target.",
        difficulty: "beginner",
        tags: ["#5", "beginner", "osint", "automation", "intel"]
      },
      {
        name: "Metagoofil",
        url: "https://github.com/laramies/metagoofil",
        desc: "Extracts metadata from publicly available documents to support reconnaissance.",
        difficulty: "beginner",
        tags: ["#6", "beginner", "osint", "metadata", "docs"]
      },
      {
        name: "OSINT Framework",
        url: "https://osintframework.com/",
        desc: "Categorized directory of OSINT resources and services used to guide investigations.",
        difficulty: "beginner",
        tags: ["#7", "beginner", "osint", "directory", "intel"]
      },
      {
        name: "Sherlock",
        url: "https://github.com/sherlock-project/sherlock",
        desc: "Checks whether a username exists across many websites and social platforms.",
        difficulty: "beginner",
        tags: ["#8", "beginner", "osint", "username", "social"]
      },
      {
        name: "GHunt",
        url: "https://github.com/mxrch/GHunt",
        desc: "OSINT framework focused on publicly available information associated with Google accounts.",
        difficulty: "intermediate",
        tags: ["#9", "intermediate", "osint", "google", "intel"]
      },
      {
        name: "Have I Been Pwned",
        url: "https://haveibeenpwned.com/",
        desc: "Checks whether an email address appears in known public data breaches.",
        difficulty: "beginner",
        tags: ["#10", "beginner", "osint", "breaches", "leaks"]
      }
    ]
  },
  {
    name: "Scanning & Reconnaissance",
    icon: "📡",
    theme: "cat-scanner",
    links: [
      {
        name: "Nmap",
        url: "https://nmap.org/",
        desc: "Network discovery and security auditing for hosts, ports, services, versions, OS detection and NSE scripts.",
        difficulty: "beginner",
        tags: ["#11", "beginner", "network", "port-scanner", "nse"]
      },
      {
        name: "Masscan",
        url: "https://github.com/robertdavidgraham/masscan",
        desc: "Very high-speed TCP port scanner designed for large address ranges.",
        difficulty: "intermediate",
        tags: ["#12", "intermediate", "scanner", "fast", "ports"]
      },
      {
        name: "ZMap",
        url: "https://zmap.io/",
        desc: "Fast scanner designed for large-scale Internet measurement.",
        difficulty: "advanced",
        tags: ["#13", "advanced", "scanner", "internet-wide", "network"]
      },
      {
        name: "Nikto",
        url: "https://github.com/sullo/nikto",
        desc: "Web-server scanner for dangerous files, outdated components and common configuration issues.",
        difficulty: "beginner",
        tags: ["#14", "beginner", "scanner", "web-server", "misconfig"]
      },
      {
        name: "OpenVAS / Greenbone",
        url: "https://www.greenbone.net/en/community-edition/",
        desc: "Open-source vulnerability scanning technology in the Greenbone ecosystem.",
        difficulty: "intermediate",
        tags: ["#15", "intermediate", "scanner", "vulnerabilities", "opensource"]
      },
      {
        name: "Nessus",
        url: "https://www.tenable.com/products/nessus",
        desc: "Professional vulnerability assessment platform for vulnerabilities and configuration weaknesses.",
        difficulty: "intermediate",
        tags: ["#16", "intermediate", "scanner", "enterprise", "audit"]
      },
      {
        name: "Acunetix",
        url: "https://www.acunetix.com/",
        desc: "Automated web vulnerability scanner for identifying web application weaknesses.",
        difficulty: "intermediate",
        tags: ["#17", "intermediate", "scanner", "dast", "web"]
      },
      {
        name: "Invicti",
        url: "https://www.invicti.com/",
        desc: "Web application security platform focused on automated discovery and validation.",
        difficulty: "intermediate",
        tags: ["#18", "intermediate", "scanner", "dast", "automated"]
      },
      {
        name: "DIRB",
        url: "https://sourceforge.net/projects/dirb/",
        desc: "Web content scanner that uses wordlists to discover directories and files.",
        difficulty: "beginner",
        tags: ["#19", "beginner", "fuzzer", "directory", "web"]
      },
      {
        name: "Gobuster",
        url: "https://github.com/OJ/gobuster",
        desc: "Go-based tool for directory/file discovery, DNS subdomain enumeration and virtual-host discovery.",
        difficulty: "beginner",
        tags: ["#20", "beginner", "fuzzer", "directory", "vhost"]
      }
    ]
  },
  {
    name: "Exploitation & Penetration Testing",
    icon: "🎯",
    theme: "cat-pentest",
    links: [
      {
        name: "Metasploit Framework",
        url: "https://www.metasploit.com/",
        desc: "Penetration-testing framework containing exploit, payload, auxiliary and post-exploitation modules.",
        difficulty: "intermediate",
        tags: ["#21", "intermediate", "exploit", "framework", "payloads"]
      },
      {
        name: "Cobalt Strike",
        url: "https://www.cobaltstrike.com/",
        desc: "Commercial adversary-simulation and red-team platform for authorized security assessments.",
        difficulty: "advanced",
        tags: ["#22", "advanced", "red-team", "c2", "adversary"]
      },
      {
        name: "SearchSploit",
        url: "https://www.exploit-db.com/searchsploit",
        desc: "Command-line interface for searching a local Exploit Database copy.",
        difficulty: "beginner",
        tags: ["#23", "beginner", "exploit-db", "offline", "cve"]
      },
      {
        name: "Evilginx2",
        url: "https://github.com/kgretzky/evilginx2",
        desc: "Adversary-in-the-middle phishing framework used in controlled red-team and security-awareness testing.",
        difficulty: "advanced",
        tags: ["#24", "advanced", "phishing", "aitm", "red-team"]
      },
      {
        name: "pwntools",
        url: "https://docs.pwntools.com/",
        desc: "Python framework simplifying exploit development, binary interaction, packing and sockets.",
        difficulty: "intermediate",
        tags: ["#25", "intermediate", "binary-exploitation", "pwn", "python"]
      },
      {
        name: "GDB (with Pwndbg/GEF)",
        url: "https://www.gnu.org/software/gdb/",
        desc: "Debugger for inspecting execution, registers, memory, stack state and assembly.",
        difficulty: "intermediate",
        tags: ["#26", "intermediate", "debugger", "pwn", "assembly"]
      },
      {
        name: "Mimikatz",
        url: "https://github.com/gentilkiwi/mimikatz",
        desc: "Windows security research tool for examining authentication material and credential-related attack paths.",
        difficulty: "advanced",
        tags: ["#27", "advanced", "windows", "credentials", "kerberos"]
      },
      {
        name: "Impacket",
        url: "https://github.com/fortra/impacket",
        desc: "Python library and tools implementing Windows-network protocols such as SMB, Kerberos and LDAP.",
        difficulty: "intermediate",
        tags: ["#28", "intermediate", "active-directory", "protocols", "python"]
      },
      {
        name: "LinPEAS / WinPEAS",
        url: "https://github.com/peass-ng/PEASS-ng",
        desc: "Automated local enumeration scripts for possible privilege-escalation paths on Linux and Windows.",
        difficulty: "beginner",
        tags: ["#29", "beginner", "privesc", "enumeration", "scripts"]
      },
      {
        name: "Scapy",
        url: "https://scapy.net/",
        desc: "Python packet-manipulation framework for crafting, sending, capturing and analyzing traffic.",
        difficulty: "intermediate",
        tags: ["#30", "intermediate", "packets", "networking", "python"]
      }
    ]
  },
  {
    name: "Web Application Security",
    icon: "🌐",
    theme: "cat-web",
    links: [
      {
        name: "Burp Suite",
        url: "https://portswigger.net/burp",
        desc: "Web security testing platform with proxying, request inspection, Repeater, Intruder, scanner and extensions.",
        difficulty: "beginner",
        tags: ["#31", "beginner", "proxy", "web-app", "scanner"]
      },
      {
        name: "OWASP ZAP",
        url: "https://www.zaproxy.org/",
        desc: "Open-source web application proxy and scanner for manual and automated testing.",
        difficulty: "beginner",
        tags: ["#32", "beginner", "proxy", "opensource", "dast"]
      },
      {
        name: "sqlmap",
        url: "https://sqlmap.org/",
        desc: "Automates detection and testing of SQL injection vulnerabilities in authorized targets.",
        difficulty: "intermediate",
        tags: ["#33", "intermediate", "sqli", "database", "fuzzer"]
      },
      {
        name: "ffuf",
        url: "https://github.com/ffuf/ffuf",
        desc: "High-performance web fuzzer for paths, parameters and virtual hosts.",
        difficulty: "intermediate",
        tags: ["#34", "intermediate", "fuzzer", "fast", "web"]
      },
      {
        name: "WPScan",
        url: "https://wpscan.com/",
        desc: "WordPress security scanner for versions, plugins, themes, users and known vulnerabilities.",
        difficulty: "beginner",
        tags: ["#35", "beginner", "wordpress", "cms", "scanner"]
      },
      {
        name: "Jaeles",
        url: "https://github.com/jaeles-project/jaeles",
        desc: "Signature-based web vulnerability scanning framework.",
        difficulty: "advanced",
        tags: ["#36", "advanced", "signatures", "scanner", "web"]
      },
      {
        name: "Arachni",
        url: "https://github.com/Arachni/arachni",
        desc: "Web application security scanner for automated assessment.",
        difficulty: "intermediate",
        tags: ["#37", "intermediate", "dast", "ruby", "scanner"]
      },
      {
        name: "Nuclei",
        url: "https://github.com/projectdiscovery/nuclei",
        desc: "Template-driven scanner for known vulnerabilities, exposures and misconfigurations.",
        difficulty: "intermediate",
        tags: ["#38", "intermediate", "templates", "scanner", "cve"]
      },
      {
        name: "httpx",
        url: "https://github.com/projectdiscovery/httpx",
        desc: "HTTP probing toolkit for live services, status codes, titles and technology detection.",
        difficulty: "beginner",
        tags: ["#39", "beginner", "probe", "http", "recon"]
      },
      {
        name: "Subfinder",
        url: "https://github.com/projectdiscovery/subfinder",
        desc: "Passive subdomain-enumeration tool aggregating multiple public sources.",
        difficulty: "beginner",
        tags: ["#40", "beginner", "subdomains", "recon", "passive"]
      }
    ]
  },
  {
    name: "Post-Exploitation",
    icon: "👑",
    theme: "cat-access",
    links: [
      {
        name: "Mimikatz",
        url: "https://github.com/gentilkiwi/mimikatz",
        desc: "Windows credential and authentication security research tool used to study credential exposure.",
        difficulty: "advanced",
        tags: ["#41", "advanced", "windows", "lsass", "tickets"]
      },
      {
        name: "PowerSploit",
        url: "https://github.com/PowerShellMafia/PowerSploit",
        desc: "PowerShell modules and scripts supporting Windows security assessment and red-team research.",
        difficulty: "advanced",
        tags: ["#42", "advanced", "powershell", "windows", "modules"]
      },
      {
        name: "BloodHound",
        url: "https://github.com/SpecterOps/BloodHound",
        desc: "Graph-based Active Directory analysis for relationships, privileges and attack paths.",
        difficulty: "intermediate",
        tags: ["#43", "intermediate", "active-directory", "graph", "attack-path"]
      },
      {
        name: "Empire",
        url: "https://github.com/BC-SECURITY/Empire",
        desc: "Post-exploitation and adversary-simulation framework supporting multiple environments.",
        difficulty: "advanced",
        tags: ["#44", "advanced", "c2", "post-exploitation", "powershell"]
      },
      {
        name: "CrackMapExec / NetExec",
        url: "https://github.com/Pennyw0rth/NetExec",
        desc: "Network-focused assessment tools for Windows/Active Directory protocol security testing.",
        difficulty: "advanced",
        tags: ["#45", "advanced", "smb", "active-directory", "spray"]
      },
      {
        name: "LaZagne",
        url: "https://github.com/AlessandroZ/LaZagne",
        desc: "Credential-recovery tool that searches supported applications for locally stored secrets.",
        difficulty: "intermediate",
        tags: ["#46", "intermediate", "credentials", "passwords", "extraction"]
      },
      {
        name: "Impacket",
        url: "https://github.com/fortra/impacket",
        desc: "Protocol and tooling suite useful for Windows/Active Directory security assessment.",
        difficulty: "advanced",
        tags: ["#47", "advanced", "wmiexec", "psexec", "kerberos"]
      },
      {
        name: "Responder",
        url: "https://github.com/lgandx/Responder",
        desc: "Tool for studying LLMNR, NBT-NS and related name-resolution weaknesses in authorized networks.",
        difficulty: "advanced",
        tags: ["#48", "advanced", "poisoning", "llmnr", "ntlm"]
      },
      {
        name: "Nishang",
        url: "https://github.com/samratashok/nishang",
        desc: "PowerShell scripts supporting penetration testing, reconnaissance and red-team research.",
        difficulty: "advanced",
        tags: ["#49", "advanced", "powershell", "red-team", "scripts"]
      },
      {
        name: "SharpCollection",
        url: "https://github.com/Flangvik/SharpCollection",
        desc: "Collection of C#/.NET tools useful for authorized Windows and Active Directory assessments.",
        difficulty: "advanced",
        tags: ["#50", "advanced", "csharp", "dotnet", "red-team"]
      }
    ]
  },
  {
    name: "Network Security",
    icon: "🔗",
    theme: "cat-network",
    links: [
      {
        name: "Wireshark",
        url: "https://www.wireshark.org/",
        desc: "Graphical network protocol analyzer for capturing and inspecting packets and conversations.",
        difficulty: "beginner",
        tags: ["#51", "beginner", "packets", "analyzer", "pcap"]
      },
      {
        name: "tcpdump",
        url: "https://www.tcpdump.org/",
        desc: "Command-line packet capture and analysis utility for troubleshooting and security analysis.",
        difficulty: "beginner",
        tags: ["#52", "beginner", "cli", "sniffer", "pcap"]
      },
      {
        name: "Snort",
        url: "https://www.snort.org/",
        desc: "Network intrusion detection and prevention system using rules to detect suspicious traffic.",
        difficulty: "intermediate",
        tags: ["#53", "intermediate", "ids", "ips", "detection"]
      },
      {
        name: "Suricata",
        url: "https://suricata.io/",
        desc: "High-performance IDS/IPS and network security monitoring engine.",
        difficulty: "intermediate",
        tags: ["#54", "intermediate", "ids", "nsm", "multithreaded"]
      },
      {
        name: "Zeek",
        url: "https://zeek.org/",
        desc: "Network security monitoring framework producing detailed logs and metadata.",
        difficulty: "intermediate",
        tags: ["#55", "intermediate", "nsm", "behavior", "monitoring"]
      },
      {
        name: "hping3",
        url: "https://github.com/antirez/hping",
        desc: "Packet-generation and network-testing utility for examining TCP/IP behavior.",
        difficulty: "intermediate",
        tags: ["#56", "intermediate", "packets", "firewall-testing", "tcp-ip"]
      },
      {
        name: "Ettercap",
        url: "https://www.ettercap-project.org/",
        desc: "Network analysis and MITM testing tool for authorized laboratory assessments.",
        difficulty: "intermediate",
        tags: ["#57", "intermediate", "mitm", "arp-spoofing", "sniffing"]
      },
      {
        name: "Bettercap",
        url: "https://www.bettercap.org/",
        desc: "Network reconnaissance, monitoring and MITM testing framework.",
        difficulty: "advanced",
        tags: ["#58", "advanced", "mitm", "ble", "wireless"]
      },
      {
        name: "Aircrack-ng",
        url: "https://www.aircrack-ng.org/",
        desc: "Wireless-security suite for monitoring and auditing Wi-Fi networks.",
        difficulty: "intermediate",
        tags: ["#59", "intermediate", "wifi", "wireless", "cracking"]
      },
      {
        name: "Kismet",
        url: "https://www.kismetwireless.net/",
        desc: "Wireless network detector, sniffer and IDS.",
        difficulty: "intermediate",
        tags: ["#60", "intermediate", "wireless", "sniffer", "wardriving"]
      }
    ]
  },
  {
    name: "Passwords & Authentication",
    icon: "🔑",
    theme: "cat-auth",
    links: [
      {
        name: "John the Ripper",
        url: "https://www.openwall.com/john/",
        desc: "Password-auditing and hash-recovery tool supporting many formats.",
        difficulty: "beginner",
        tags: ["#61", "beginner", "passwords", "hashes", "cracking"]
      },
      {
        name: "Hashcat",
        url: "https://hashcat.net/hashcat/",
        desc: "High-performance password-recovery and hash-auditing tool with CPU/GPU acceleration.",
        difficulty: "intermediate",
        tags: ["#62", "intermediate", "gpu", "hashes", "fast-cracking"]
      },
      {
        name: "Hydra",
        url: "https://github.com/vanhauser-thc/thc-hydra",
        desc: "Parallel login-auditing tool supporting numerous network protocols.",
        difficulty: "intermediate",
        tags: ["#63", "intermediate", "bruteforce", "protocols", "login"]
      },
      {
        name: "Medusa",
        url: "https://github.com/jmk-foofus/medusa",
        desc: "Parallelized network login auditor for authentication services.",
        difficulty: "intermediate",
        tags: ["#64", "intermediate", "bruteforce", "parallel", "audit"]
      },
      {
        name: "CeWL",
        url: "https://github.com/digininja/CeWL",
        desc: "Creates custom wordlists by collecting words from websites.",
        difficulty: "beginner",
        tags: ["#65", "beginner", "wordlists", "spider", "custom"]
      },
      {
        name: "Cain & Abel",
        url: "https://www.oxid.it/cain.html",
        desc: "Legacy Windows password-recovery and security-auditing utility, mainly relevant to historical systems and labs.",
        difficulty: "intermediate",
        tags: ["#66", "intermediate", "windows", "recovery", "legacy"]
      },
      {
        name: "Ophcrack",
        url: "https://ophcrack.sourceforge.io/",
        desc: "Password-recovery tool based on rainbow tables, historically focused on Windows hashes.",
        difficulty: "beginner",
        tags: ["#67", "beginner", "rainbow-tables", "lm-ntlm", "recovery"]
      },
      {
        name: "Kerbrute",
        url: "https://github.com/ropnop/kerbrute",
        desc: "Kerberos-focused enumeration and password-auditing utility for Active Directory.",
        difficulty: "intermediate",
        tags: ["#68", "intermediate", "kerberos", "active-directory", "user-enum"]
      },
      {
        name: "Patator",
        url: "https://github.com/lanjelot/patator",
        desc: "Modular multi-purpose brute-force testing framework supporting multiple protocols.",
        difficulty: "intermediate",
        tags: ["#69", "intermediate", "bruteforce", "modular", "multi-protocol"]
      },
      {
        name: "Crowbar",
        url: "https://github.com/galkan/crowbar",
        desc: "Credential-auditing tool supporting services such as RDP and SSH in authorized environments.",
        difficulty: "intermediate",
        tags: ["#70", "intermediate", "spraying", "rdp", "ssh"]
      }
    ]
  },
  {
    name: "Digital Forensics & Incident Response",
    icon: "🔬",
    theme: "cat-forensics",
    links: [
      {
        name: "The Sleuth Kit / Autopsy",
        url: "https://www.sleuthkit.org/",
        desc: "Digital-forensics toolkit for disk images, file systems, deleted data and forensic artifacts.",
        difficulty: "intermediate",
        tags: ["#71", "intermediate", "forensics", "disk-image", "autopsy"]
      },
      {
        name: "Volatility Framework",
        url: "https://volatilityfoundation.org/",
        desc: "Memory-forensics framework for RAM captures, processes and volatile artifacts.",
        difficulty: "advanced",
        tags: ["#72", "advanced", "memory", "ram-dump", "incident-response"]
      },
      {
        name: "FTK Imager",
        url: "https://www.exterro.com/ftk-product-downloads",
        desc: "Forensic acquisition and evidence-preview tool for disk images.",
        difficulty: "intermediate",
        tags: ["#73", "intermediate", "evidence", "imaging", "triage"]
      },
      {
        name: "Redline",
        url: "https://www.magnetforensics.com/resources/magnet-axiom-redline/",
        desc: "Endpoint investigation and threat-hunting tool for collecting and analyzing forensic artifacts.",
        difficulty: "intermediate",
        tags: ["#74", "intermediate", "endpoint", "threat-hunting", "triage"]
      },
      {
        name: "SIFT Workstation",
        url: "https://www.sans.org/tools/sift-workstation/",
        desc: "Forensic workstation environment containing tools for digital forensics and incident response.",
        difficulty: "advanced",
        tags: ["#75", "advanced", "dfir", "linux", "distro"]
      },
      {
        name: "Plaso / Log2Timeline",
        url: "https://github.com/log2timeline/plaso",
        desc: "Creates forensic timelines by extracting timestamps and artifacts from evidence sources.",
        difficulty: "advanced",
        tags: ["#76", "advanced", "timeline", "artifacts", "analysis"]
      },
      {
        name: "YARA",
        url: "https://virustotal.github.io/yara/",
        desc: "Rule-based pattern matching for malware classification, threat hunting and file analysis.",
        difficulty: "intermediate",
        tags: ["#77", "intermediate", "yara", "malware", "rules"]
      },
      {
        name: "RegRipper",
        url: "https://github.com/keydet89/RegRipper3.0",
        desc: "Parses Windows Registry hives to extract forensic artifacts.",
        difficulty: "intermediate",
        tags: ["#78", "intermediate", "registry", "windows", "forensics"]
      },
      {
        name: "bulk_extractor",
        url: "https://github.com/simsong/bulk_extractor",
        desc: "Extracts useful forensic features from raw storage without relying on file-system structures.",
        difficulty: "advanced",
        tags: ["#79", "advanced", "extraction", "carving", "artifacts"]
      },
      {
        name: "Eric Zimmerman's Tools",
        url: "https://ericzimmerman.github.io/",
        desc: "Collection of Windows forensic utilities for artifacts, timelines, registry data and system activity.",
        difficulty: "advanced",
        tags: ["#80", "advanced", "windows-forensics", "mft", "evtx"]
      }
    ]
  },
  {
    name: "Cloud & Container Security",
    icon: "☁️",
    theme: "cat-cloud",
    links: [
      {
        name: "Scout Suite",
        url: "https://github.com/nccgroup/ScoutSuite",
        desc: "Multi-cloud security-auditing tool for configuration and posture issues.",
        difficulty: "intermediate",
        tags: ["#81", "intermediate", "cloud", "audit", "multi-cloud"]
      },
      {
        name: "Prowler",
        url: "https://github.com/prowler-cloud/prowler",
        desc: "Cloud-security assessment and compliance tool, especially useful for AWS security checks.",
        difficulty: "intermediate",
        tags: ["#82", "intermediate", "aws", "compliance", "cis"]
      },
      {
        name: "Pacu",
        url: "https://github.com/RhinoSecurityLabs/pacu",
        desc: "AWS-focused penetration-testing and security-research framework for authorized assessments.",
        difficulty: "advanced",
        tags: ["#83", "advanced", "aws", "exploitation", "red-team"]
      },
      {
        name: "Trivy",
        url: "https://github.com/aquasecurity/trivy",
        desc: "Scanner for vulnerabilities, misconfigurations and secrets across containers, filesystems and cloud artifacts.",
        difficulty: "beginner",
        tags: ["#84", "beginner", "containers", "iac", "vulnerabilities"]
      },
      {
        name: "Kube-bench",
        url: "https://github.com/aquasecurity/kube-bench",
        desc: "Checks Kubernetes configuration against CIS Kubernetes Benchmark recommendations.",
        difficulty: "intermediate",
        tags: ["#85", "intermediate", "kubernetes", "cis", "benchmark"]
      },
      {
        name: "Falco",
        url: "https://falco.org/",
        desc: "Runtime security and threat-detection engine for Linux, containers and cloud-native workloads.",
        difficulty: "advanced",
        tags: ["#86", "advanced", "runtime", "threat-detection", "ebpf"]
      },
      {
        name: "Checkov",
        url: "https://github.com/bridgecrewio/checkov",
        desc: "Static-analysis tool for security and compliance problems in Infrastructure as Code.",
        difficulty: "intermediate",
        tags: ["#87", "intermediate", "iac", "terraform", "sast"]
      },
      {
        name: "Cloud Custodian",
        url: "https://cloudcustodian.io/",
        desc: "Policy-as-code engine for managing and auditing cloud resources against organizational rules.",
        difficulty: "advanced",
        tags: ["#88", "advanced", "policy", "governance", "automation"]
      },
      {
        name: "Terrascan",
        url: "https://github.com/tenable/terrascan",
        desc: "Static-analysis tool for security and compliance issues in Infrastructure as Code.",
        difficulty: "intermediate",
        tags: ["#89", "intermediate", "iac", "sast", "compliance"]
      },
      {
        name: "Grype",
        url: "https://github.com/anchore/grype",
        desc: "Vulnerability scanner for container images and software packages.",
        difficulty: "beginner",
        tags: ["#90", "beginner", "containers", "sbom", "cve"]
      }
    ]
  },
  {
    name: "Reverse Engineering",
    icon: "⚙️",
    theme: "cat-reverse",
    links: [
      {
        name: "Ghidra",
        url: "https://ghidra-sre.org/",
        desc: "Free reverse-engineering suite for disassembly, decompilation, debugging and binary analysis.",
        difficulty: "intermediate",
        tags: ["#91", "intermediate", "decompiler", "nsa", "disassembler"]
      },
      {
        name: "IDA Pro",
        url: "https://hex-rays.com/ida-pro/",
        desc: "Professional disassembler and reverse-engineering platform for binary and malware analysis.",
        difficulty: "advanced",
        tags: ["#92", "advanced", "disassembler", "decompiler", "industry-standard"]
      },
      {
        name: "x64dbg",
        url: "https://x64dbg.com/",
        desc: "Windows debugger for execution, memory, registers, modules and low-level behavior.",
        difficulty: "intermediate",
        tags: ["#93", "intermediate", "debugger", "windows", "x64"]
      },
      {
        name: "Radare2",
        url: "https://rada.re/n/",
        desc: "Open-source framework for disassembly, analysis, debugging and binary inspection.",
        difficulty: "advanced",
        tags: ["#94", "advanced", "cli", "disassembly", "reversing"]
      },
      {
        name: "Cutter",
        url: "https://cutter.re/",
        desc: "Graphical reverse-engineering interface for Rizin-based workflows.",
        difficulty: "intermediate",
        tags: ["#95", "intermediate", "gui", "radare2", "reversing"]
      },
      {
        name: "Binary Ninja",
        url: "https://binary.ninja/",
        desc: "Reverse-engineering platform with disassembly and intermediate-language analysis.",
        difficulty: "advanced",
        tags: ["#96", "advanced", "platform", "il", "decompiler"]
      },
      {
        name: "Frida",
        url: "https://frida.re/",
        desc: "Dynamic instrumentation toolkit for observing and modifying application behavior at runtime.",
        difficulty: "advanced",
        tags: ["#97", "advanced", "hooking", "instrumentation", "dynamic"]
      },
      {
        name: "dnSpy",
        url: "https://github.com/dnSpyEx/dnSpy",
        desc: ".NET decompiler and debugger for managed applications and assemblies.",
        difficulty: "intermediate",
        tags: ["#98", "intermediate", "dotnet", "debugger", "decompiler"]
      },
      {
        name: "Jadx",
        url: "https://github.com/skylot/jadx",
        desc: "Android DEX/APK decompiler that produces readable Java-like source for application analysis.",
        difficulty: "beginner",
        tags: ["#99", "beginner", "android", "apk", "decompiler"]
      },
      {
        name: "GDB (GNU Project Debugger)",
        url: "https://www.gnu.org/software/gdb/",
        desc: "General-purpose debugger for execution, memory, registers, stack and assembly analysis.",
        difficulty: "intermediate",
        tags: ["#100", "intermediate", "debugger", "gnu", "linux"]
      }
    ]
  }
];
