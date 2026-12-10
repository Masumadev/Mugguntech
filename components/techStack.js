"use client";
import Image from "next/image";
import { useState } from "react";
import ScrollFadeIn from "./ScrollFadeIn";

const TechStack = () => {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
      { 
        label: "Frontend", 
        content: [
            {
                name: 'HTML5',
                logo: '/html.webp'
            },
            {
                name: 'CSS3 / SCSS',
                logo: '/css3.webp'
            },
            {
                name: 'JavaScript (ES6+)',
                logo: '/javascript.webp'
            },
            {
                name: 'TypeScript',
                logo: '/typescript.webp'
            },
            {
                name: 'ReactJS',
                logo: '/react.webp'
            },
            {
                name: 'Next.js',
                logo: '/nextjs.webp'
            },
            {
                name: 'Angular',
                logo: '/angular.webp'
            },
            {
                name: 'Vue.js',
                logo: '/vue.webp'
            },
            {
                name: 'Vite',
                logo: '/vite.webp'
            },
            {
                name: 'Tailwind CSS',
                logo: '/tailwindcss.webp'
            },
            {
                name: 'Bootstrap',
                logo: '/bootstrap.webp'
            }
        ]
      },
      { 
        label: "Backend",
        content: [
            {
                name: 'Node.js',
                logo: '/node.webp'
            },
            {
                name: 'Express.js',
                logo: '/express.webp'
            },
            {
                name: 'NestJS',
                logo: '/nestjs.webp'
            },
            {
                name: 'Python',
                logo: '/python.webp'
            },
            {
                name: 'Django',
                logo: '/django.webp'
            },
            {
                name: 'Flask',
                logo: '/flask.webp'
            },
            {
                name: 'Java',
                logo: '/java.webp'
            },
            {
                name: 'Spring Boot',
                logo: '/springboot.webp'
            },
            {
                name: 'PHP',
                logo: '/php.webp'
            },
            {
                name: 'Laravel',
                logo: '/laravel.webp'
            },
            {
                name: '.NET Core',
                logo: '/dotnetcore.webp'
            },
            {
                name: 'Go (Golang)',
                logo: '/gogolang.webp'
            },
        ]
      },
      { 
        label: "Mobile",
        content: [
            {
                name: 'Flutter',
                logo: '/flutter.webp'
            },
            {
                name: 'React Native',
                logo: '/angular.webp'
            },
            {
                name: 'Swift (iOS)',
                logo: '/swift.webp'
            },
            {
                name: 'Kotlin (Android)',
                logo: '/kotlin.webp'
            },
            {
                name: 'Java (Android)',
                logo: '/java.webp'
            },
            {
                name: 'Ionic',
                logo: '/ionic.webp'
            },
            {
                name: 'Xamarin',
                logo: '/xamarin.webp'
            }
        ]
      },
      { 
        label: "Cloud",
        content: [
            {
                name: 'AWS',
                logo: '/aws.webp'
            },
            {
                name: 'Microsoft Azure',
                logo: '/microsoftazure.webp'
            },
            {
                name: 'GCP',
                logo: '/googlecloudplatform.webp'
            },
            {
                name: 'DigitalOcean',
                logo: '/digitalocean.webp'
            },
            {
                name: 'Heroku',
                logo: '/heroku.webp'
            },
            {
                name: 'Vercel',
                logo: '/vercel.webp'
            },
            {
                name: 'Netlify',
                logo: '/netlify.webp'
            }
        ]
      },
      { 
        label: "DevOps",
        content: [
            {
                name: 'Docker',
                logo: '/docker.webp'
            },
            {
                name: 'Kubernetes',
                logo: '/kubernetes.webp'
            },
            {
                name: 'Jenkins',
                logo: '/jenkins.webp'
            },
            {
                name: 'GitHub Actions',
                logo: '/githubactions.webp'
            },
            {
                name: 'GitLab CI/CD',
                logo: '/gitlab.webp'
            },
            {
                name: 'Terraform',
                logo: '/terraform.webp'
            },
            {
                name: 'Ansible',
                logo: '/ansible.webp'
            },
            {
                name: 'AWS CodePipeline',
                logo: '/awscodepipeline.webp'
            },
            {
                name: 'CircleCI',
                logo: '/circlecl.webp'
            },
            {
                name: 'Prometheus',
                logo: '/prometheus.webp'
            },
            {
                name: 'Grafana',
                logo: '/grafana.webp'
            }
        ]
      },
      { 
        label: "Databases",
        content: [
            {
                name: 'PostgreSQL',
                logo: '/postgresql.webp'
            },
            {
                name: 'MySQL',
                logo: '/mysql.webp'
            },
            {
                name: 'MongoDB',
                logo: '/mongodb.webp'
            },
            {
                name: 'Firebase',
                logo: '/firebase.webp'
            },
            {
                name: 'Redis',
                logo: '/redis.webp'
            },
            {
                name: 'SQLite',
                logo: '/sqlite.webp'
            },
            {
                name: 'Elasticsearch',
                logo: '/elasticsearch.webp'
            },
            {
                name: 'DynamoDB',
                logo: '/dynamodb.webp'
            },
            {
                name: 'Supabase',
                logo: '/supabase.webp'
            }
        ]
      },
    ];
    return (
        <section className='py-12 overflow-hidden relative'>
            <div className="max-w-7xl mx-auto px-4">
                <ScrollFadeIn as="div" direction="up" delay={0.2} className='mb-6 sm:mb-12'>
                    <h3 className='text-black font-bold mb-2'>Our <span className='text-[var(--theme-color)]'>Tech</span> Stack</h3>
                </ScrollFadeIn>
                <div className="flex flex-wrap mr-[-5px]">
                    <ScrollFadeIn as="div" direction="right" delay={0.5} className="w-[100%] scroll-hideover mb-4 dskhideshadow">
                        <div className="bg-[var(--light-bg)] py-2 sm:py-4 px-4 flex justify-around overflow-x-scroll whitespace-nowrap [&::-webkit-scrollbar]:hidden -ms-overflow-style:none scrollbar-width:none">
                            {tabs.map((tab, index) => (
                            <div className="mb-1 sm:mb-3" key={index}>
                                <button 
                                    onClick={() => setActiveTab(index)}
                                    className={`mr-2 sm:mr-0 ml-2 sm:ml-0 py-1 sm:py-2 px-2 border-b font-semibold cursor-pointer ${activeTab === index ? "text-[var(--theme-color)]" : "text-black"}`}
                                    >
                                    {tab.label}
                                </button>
                            </div>
                            ))}
                        </div>
                    </ScrollFadeIn>
                    <ScrollFadeIn as="div" direction="left" delay={0.6} className="w-[100%] flex flex-wrap justify-center self-start mt-2 sm:mt-[-12px]">
                    {tabs[activeTab].content.map((item, idx) => (
                        <div key={idx} className="max-w-[25%] w-auto min-w-[25%] py-1 px-1 sm:px-3 sm:py-3">
                            <div className="px-3 py-2  box-border bg-[var(--light-bg)] rounded-[10px] text-center mx-auto">
                                <Image src={item.logo} alt={item.name} height={80} width={80} className="w-20 h-20 object-contain mb-1 mx-auto" />
                                <span className="text-[13px] sm:text-[17px]">{item.name}</span>
                            </div>
                        </div>
                    ))}
                    </ScrollFadeIn>
                </div>
            </div>
        </section>
    )
}

export default TechStack