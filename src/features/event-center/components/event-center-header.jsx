"use client";

import { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import { Calendar, ChevronDown, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";
import { cn } from "@/lib/cn";

const MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function EventCenterHeader({ selectedDate, onDateChange }) {
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [currentMonth, setCurrentMonth] = useState(() => selectedDate ? selectedDate.getMonth() : new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(() => selectedDate ? selectedDate.getFullYear() : new Date().getFullYear());
    const calendarRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (calendarRef.current && !calendarRef.current.contains(event.target)) {
                setIsCalendarOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const formatDate = (date) => {
        if (!date) return "Select Date";
        return new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }).format(date);
    };

    const generateCalendarCells = (year, month) => {
        const cells = [];
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        const prevMonthYear = month === 0 ? year - 1 : year;
        const prevMonth = month === 0 ? 11 : month - 1;
        const daysInPrevMonth = new Date(prevMonthYear, prevMonth + 1, 0).getDate();
        
        for (let i = firstDay - 1; i >= 0; i--) {
            cells.push({
                date: new Date(prevMonthYear, prevMonth, daysInPrevMonth - i),
                month: prevMonth
            });
        }
        
        for (let i = 1; i <= daysInMonth; i++) {
            cells.push({
                date: new Date(year, month, i),
                month
            });
        }
        
        const nextMonthYear = month === 11 ? year + 1 : year;
        const nextMonth = month === 11 ? 0 : month + 1;
        const remaining = 42 - cells.length;
        for (let i = 1; i <= remaining; i++) {
            cells.push({
                date: new Date(nextMonthYear, nextMonth, i),
                month: nextMonth
            });
        }
        
        return cells;
    };

    const handlePrevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const handleNextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const handleCellClick = (date, hasEvent) => {
        if (hasEvent) {
            Swal.fire({
                title: `<span class="text-card-title-lg font-semibold text-gray-10">Event Details</span>`,
                html: `
                    <div class="text-left pt-2 flex flex-col gap-3">
                        <div class="border-b border-border pb-3">
                            <span class="inline-flex items-center rounded bg-accent-blue/10 px-2.5 py-0.5 text-xs font-bold text-accent-blue uppercase">
                                Gala Event
                            </span>
                            <h3 class="text-[16px] font-bold text-gray-10 mt-1.5">Annual Alumni Gala 2026</h3>
                        </div>
                        <div class="flex flex-col gap-1 text-body-2 text-gray-7">
                            <span class="font-bold text-gray-10">Description:</span>
                            <span>Sustaining the legacy of your institutional pedigree. Join us for a night of networking, cultural events, and gourmet dinner.</span>
                        </div>
                        <div class="grid grid-cols-2 gap-2 text-body-3 text-gray-5 mt-1.5">
                            <div class="flex flex-col">
                                <span class="font-bold text-gray-10">Time:</span>
                                <span>7:00 PM onwards</span>
                            </div>
                            <div class="flex flex-col">
                                <span class="font-bold text-gray-10">Location:</span>
                                <span>Grand Ballroom, Radisson Blu, Dhaka</span>
                            </div>
                        </div>
                    </div>
                `,
                confirmButtonText: "Close",
                confirmButtonColor: "#4B5AF5",
                customClass: {
                    popup: "rounded-lg"
                }
            });
        } else {
            onDateChange(date);
            setIsCalendarOpen(false);
        }
    };

    const handleClear = () => {
        onDateChange(null);
        setIsCalendarOpen(false);
    };

    const handleToday = () => {
        const today = new Date();
        onDateChange(today);
        setCurrentMonth(today.getMonth());
        setCurrentYear(today.getFullYear());
        setIsCalendarOpen(false);
    };

    const handleCreateEvent = () => {
        Swal.fire({
            title: `<span class="text-card-title-lg font-semibold text-gray-10">Create New Event</span>`,
            width: 600,
            html: `
                <div class="text-left max-h-[60vh] overflow-y-auto pr-2 flex flex-col gap-4">
                    <!-- Section 1: Basic Info -->
                    <div>
                        <div class="text-[13px] font-bold text-gray-10 border-b border-border pb-1 mb-2">Basic Information</div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Event Title *</label>
                                <input id="event-title" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue" placeholder="Ex: Alumni Homecoming 2026">
                            </div>
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Category *</label>
                                <select id="event-cat" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue">
                                    <option value="Career & Placement">Career & Placement</option>
                                    <option value="Homecoming">Homecoming</option>
                                    <option value="Seminar & Panel">Seminar & Panel</option>
                                    <option value="Workshop">Workshop</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Event Status *</label>
                                <select id="event-status" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue">
                                    <option value="Upcoming">Upcoming</option>
                                    <option value="Active">Active</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Organiser *</label>
                                <select id="event-organiser" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue">
                                    <option value="Office of Alumni Relations">Office of Alumni Relations</option>
                                    <option value="Alumni Association">Alumni Association</option>
                                    <option value="Student Union">Student Union</option>
                                </select>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Event Mode *</label>
                                <select id="event-mode" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue">
                                    <option value="Physical">Physical</option>
                                    <option value="Online">Online</option>
                                    <option value="Hybrid">Hybrid</option>
                                </select>
                            </div>
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Contact Name *</label>
                                <input id="event-contact" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue" placeholder="Ex: Tareq Bin Ali" value="Tareq Bin Ali">
                            </div>
                        </div>
                    </div>

                    <!-- Section 2: Date & Time -->
                    <div>
                        <div class="text-[13px] font-bold text-gray-10 border-b border-border pb-1 mb-2">Date & Time</div>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Date *</label>
                                <input id="event-date" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue" placeholder="Ex: 12th Feb, 2026">
                            </div>
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Start Time *</label>
                                <input id="event-start-time" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue" placeholder="Ex: 9:15 AM">
                            </div>
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">End Time *</label>
                                <input id="event-end-time" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue" placeholder="Ex: 1:00 PM">
                            </div>
                        </div>
                    </div>

                    <!-- Section 3: Location -->
                    <div>
                        <div class="text-[13px] font-bold text-gray-10 border-b border-border pb-1 mb-2">Location</div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Venue Name *</label>
                                <input id="event-venue" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue" placeholder="Ex: Auditorium, BRAC University">
                            </div>
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Address *</label>
                                <input id="event-address" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue" placeholder="Ex: 66 Mohakhali, Dhaka">
                            </div>
                        </div>
                    </div>

                    <!-- Section 4: Audience -->
                    <div>
                        <div class="text-[13px] font-bold text-gray-10 border-b border-border pb-1 mb-2">Audience</div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Audience Type *</label>
                                <input id="event-audience-type" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue" placeholder="Ex: Open to All Alumni" value="Open to All Alumni">
                            </div>
                            <div class="flex flex-col gap-1">
                                <label class="text-[12px] font-semibold text-gray-5">Additional Note (Optional)</label>
                                <input id="event-audience-note" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue" placeholder="Ex: Graduated before 2025" value="Graduated before 2025">
                            </div>
                        </div>
                    </div>

                    <!-- Section 5: Description -->
                    <div>
                        <div class="text-[13px] font-bold text-gray-10 border-b border-border pb-1 mb-2">Event Description</div>
                        <div class="flex flex-col gap-1">
                            <label class="text-[12px] font-semibold text-gray-5">About *</label>
                            <textarea id="event-desc" rows="3" class="w-full rounded-md border border-border bg-white px-3 py-2 text-[13px] text-gray-10 focus:outline-none focus:ring-1 focus:ring-accent-blue" placeholder="Write a short event summary..."></textarea>
                        </div>
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: "Create Event",
            confirmButtonColor: "#4b5af5",
            cancelButtonColor: "#717485",
            preConfirm: () => {
                const title = document.getElementById("event-title").value.trim();
                const category = document.getElementById("event-cat").value;
                const status = document.getElementById("event-status").value;
                const organiser = document.getElementById("event-organiser").value;
                const mode = document.getElementById("event-mode").value;
                const contact = document.getElementById("event-contact").value.trim();
                
                const date = document.getElementById("event-date").value.trim();
                const startTime = document.getElementById("event-start-time").value.trim();
                const endTime = document.getElementById("event-end-time").value.trim();
                
                const venueName = document.getElementById("event-venue").value.trim();
                const address = document.getElementById("event-address").value.trim();
                
                const audienceType = document.getElementById("event-audience-type").value.trim();
                const audienceNote = document.getElementById("event-audience-note").value.trim();
                const desc = document.getElementById("event-desc").value.trim();
                
                if (!title || !contact || !date || !startTime || !endTime || !venueName || !address || !audienceType || !desc) {
                    Swal.showValidationMessage("Please fill in all required fields marked with *");
                    return false;
                }
                
                const eventId = "evt-" + Math.floor(100 + Math.random() * 900);
                return {
                    id: eventId,
                    imageSrc: `/images/event-thumb-${Math.floor(1 + Math.random() * 3)}.jpg`,
                    tab: "active",
                    category,
                    urgencyLabel: status === "Upcoming" ? "Upcoming" : status,
                    title,
                    date,
                    time: `${startTime} ~ ${endTime}`,
                    location: `${venueName}, ${address}`,
                    rsvpCount: 0,
                    
                    statusLabel: status,
                    summary: `${date} - ${startTime} ~ ${endTime} - ${venueName}`,
                    heroImageSrc: `/images/event-thumb-${Math.floor(1 + Math.random() * 3)}.jpg`,
                    startAt: new Date().toISOString(),
                    endAt: new Date().toISOString(),
                    locationName: venueName,
                    locationAddress: address,
                    mapUrl: "https://maps.google.com",
                    audiencePrimary: audienceType,
                    audienceSecondary: audienceNote,
                    organiser,
                    eventMode: mode,
                    createdBy: contact,
                    about: desc,
                    countdown: {
                        days: "05",
                        hours: "12",
                        minutes: "45",
                        seconds: "00",
                    },
                    registrationTotal: 0,
                    registrantAvatars: [],
                    shareUrl: `https://alumni.bracu.ac.bd/events/${eventId}`
                };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                if (typeof window !== "undefined" && window.addEvent) {
                    window.addEvent(result.value);
                }
                Swal.fire({
                    title: "Created!",
                    text: `New event "${result.value.title}" created successfully.`,
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    return (<header className="flex flex-col gap-4 p-4 sm:p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1 sm:gap-2">
        <div className="flex items-center gap-2">
          <SidebarToggle />
          <h1 className="text-title-1 text-gray-10">Event Center</h1>
        </div>
        <p className="text-body-1 text-gray-5">
          Organize and manage institutional events and RSVP tracking.
        </p>
      </div>
      <div className="flex flex-row items-center gap-3 max-w-[360px]:flex-wrap">
        <div className="relative" ref={calendarRef}>
          <Button 
            variant="secondary" 
            className="border bg-white cursor-pointer flex items-center gap-1 py-1.5 px-2 sm:py-1.5 sm:px-4 text-[12px] sm:text-[14px] h-9 sm:h-9"
            onClick={() => setIsCalendarOpen(!isCalendarOpen)}
          >
            <Calendar className="size-icon-md text-gray-5" strokeWidth={1.5}/>
            {formatDate(selectedDate)}
            <ChevronDown className="size-icon-md text-gray-5" strokeWidth={1.5}/>
          </Button>
          
          {isCalendarOpen && (
            <div className="absolute right-0 top-full mt-2 w-[280px] rounded-lg border border-border bg-white p-4 shadow-md z-50">
              {/* Month/Year Header */}
              <div className="flex items-center justify-between mb-3">
                <button 
                  type="button"
                  onClick={handlePrevMonth}
                  className="p-1 rounded-md hover:bg-gray-100 text-gray-5 hover:text-gray-10 transition-colors"
                >
                  <ChevronLeft className="size-4" strokeWidth={2} />
                </button>
                <span className="text-body-2 font-bold text-gray-10">
                  {MONTH_NAMES[currentMonth]} {currentYear}
                </span>
                <button 
                  type="button"
                  onClick={handleNextMonth}
                  className="p-1 rounded-md hover:bg-gray-100 text-gray-5 hover:text-gray-10 transition-colors"
                >
                  <ChevronRight className="size-4" strokeWidth={2} />
                </button>
              </div>

              {/* Weekdays Row */}
              <div className="grid grid-cols-7 gap-y-1 justify-items-center text-center mb-1">
                {WEEKDAYS.map((day) => (
                  <span key={day} className="text-caption-1 font-semibold text-gray-5 w-8 h-8 flex items-center justify-center">
                    {day}
                  </span>
                ))}
              </div>
              
              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-y-1 justify-items-center text-center">
                {generateCalendarCells(currentYear, currentMonth).map((cell, idx) => {
                  const isCurrentMonth = cell.month === currentMonth;
                  const dateVal = cell.date;
                  const isJune27_2026 = dateVal.getFullYear() === 2026 && dateVal.getMonth() === 5 && dateVal.getDate() === 27;
                  
                  const today = new Date();
                  const isToday = dateVal.getFullYear() === today.getFullYear() && 
                                  dateVal.getMonth() === today.getMonth() && 
                                  dateVal.getDate() === today.getDate();
                                  
                  const isSelected = selectedDate && 
                                     dateVal.getFullYear() === selectedDate.getFullYear() && 
                                     dateVal.getMonth() === selectedDate.getMonth() && 
                                     dateVal.getDate() === selectedDate.getDate();

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleCellClick(dateVal, isJune27_2026)}
                      className={cn(
                        "w-8 h-8 flex items-center justify-center text-[12px] rounded-full transition-colors cursor-pointer relative",
                        // Month day color
                        isCurrentMonth ? "text-gray-10" : "text-gray-300",
                        
                        // Highlight styles
                        isSelected && "bg-accent-blue text-white hover:bg-accent-blue/90 font-bold",
                        isToday && !isSelected && "border border-accent-blue text-accent-blue font-semibold",
                        isJune27_2026 && !isSelected && "bg-[#eef2ff] hover:bg-[#e0e7ff] text-[#4b5af5] font-bold after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-[#4b5af5] after:rounded-full",
                        
                        // Standard hover (if not selected)
                        !isSelected && !isJune27_2026 && "hover:bg-gray-100"
                      )}
                    >
                      {dateVal.getDate()}
                    </button>
                  );
                })}
              </div>

              {/* Footer Buttons */}
              <div className="flex items-center justify-between border-t border-border mt-3 pt-3">
                <button 
                  type="button"
                  onClick={handleClear} 
                  className="text-[12px] font-medium text-gray-5 hover:text-gray-10 transition-colors cursor-pointer"
                >
                  Clear
                </button>
                <button 
                  type="button"
                  onClick={handleToday} 
                  className="text-[12px] font-semibold text-accent-blue hover:text-accent-blue/80 transition-colors cursor-pointer"
                >
                  Today
                </button>
              </div>
            </div>
          )}
        </div>
        <ButtonLink href="/event-center/create" className="py-1.5 px-1 sm:py-1.5 sm:px-4 text-[12px] sm:text-[14px] h-9 sm:h-9 flex items-center gap-1">
          <Plus className="size-icon-md" strokeWidth={1.5}/>
          Create New Event
        </ButtonLink>
      </div>
    </header>);
}   
